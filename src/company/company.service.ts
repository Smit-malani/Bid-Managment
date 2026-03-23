import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-comapny.dto';

@Injectable()
export class CompanyService {
  constructor(private prisma: PrismaService) {}

  // ✅ Updated to support Pagination (Matching User Controller style)
  async findAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;

    const [data, total] = await this.prisma.$transaction([
      this.prisma.company.findMany({
        where: { isActive: true },
        // ✅ Add this include block to populate the user details
        include: {
          creator: {
            // Note: In Prisma, if your relation is 'addedBy',
            // use the relation name defined in your schema.
            select: {
              name: true, // Only fetch the name to keep the response light
            },
          },
          _count: {
            select: {
              clients: {
                where: { isActive: true },
              },
            },
          },
        },
        skip: Number(skip),
        take: Number(limit),
        orderBy: { id: 'desc' },
      }),
      this.prisma.company.count({ where: { isActive: true } }),
    ]);

    return {
      success: true,
      data,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // ✅ Create with Audit Trail
  async create(dto: CreateCompanyDto, userId: number) {
    return this.prisma.company.create({
      data: {
        companyName: dto.companyName,
        isActive: dto.isActive ?? true,
        addedBy: userId,
        updatedBy: userId,
        createdAt: new Date(),
        lastUpdate: new Date(),
      },
    });
  }

  // ✅ Update with Audit Trail and Error Handling
  async update(id: number, dto: UpdateCompanyDto, userId: number) {
    // Check if company exists first
    const company = await this.prisma.company.findUnique({ where: { id } });
    if (!company)
      throw new NotFoundException(`Company with ID ${id} not found`);

    return this.prisma.company.update({
      where: { id },
      data: {
        ...dto,
        updatedBy: userId,
        lastUpdate: new Date(),
      },
    });
  }

  // ✅ Soft Delete (Update isActive flag)
  async remove(id: number, userId: number) {
    // 1. Check if the company exists
    const company = await this.prisma.company.findUnique({ where: { id } });
    if (!company) {
      throw new NotFoundException(`Company with ID ${id} not found`);
    }

    // 2. Run both updates in a transaction to ensure data consistency
    return this.prisma.$transaction(async (tx) => {
      // Deactivate all clients associated with this company
      await tx.client.updateMany({
        where: { companyId: id },
        data: {
          isActive: false,
          updatedBy: userId,
        },
      });

      // Deactivate the company itself
      return tx.company.update({
        where: { id },
        data: {
          isActive: false,
          updatedBy: userId,
          lastUpdate: new Date(),
        },
      });
    });
  }
}
