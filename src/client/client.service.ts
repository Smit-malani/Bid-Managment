import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Injectable()
export class ClientService {
  constructor(private prisma: PrismaService) {}

  // Fetch all active clients with their parent Company name
  async findAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;

    const [data, total] = await this.prisma.$transaction([
      this.prisma.client.findMany({
        where: { isActive: true },
        include: {
          company: {
            select: { companyName: true },
          },
        },
        skip: Number(skip),
        take: Number(limit),
        orderBy: { id: 'desc' },
      }),
      this.prisma.client.count({ where: { isActive: true } }),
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

  // Create client using CreateClientDto
  async create(dto: CreateClientDto, userId: number) {
    return this.prisma.client.create({
      data: {
        clientName: dto.clientName,
        clientEmail: dto.clientEmail,
        companyId: dto.companyId,
        isActive: dto.isActive ?? true,
        addedBy: userId,
        updatedBy: userId,
        createdAt: new Date(),
      },
    });
  }

  // Update client using UpdateClientDto
  async update(id: number, dto: UpdateClientDto, userId: number) {
    const client = await this.prisma.client.findUnique({ where: { id } });
    if (!client) throw new NotFoundException(`Client with ID ${id} not found`);

    return this.prisma.client.update({
      where: { id },
      data: {
        ...dto, // Spreads optional fields: clientName, clientEmail, companyId, isActive
        updatedBy: userId,
      },
    });
  }

  // Soft delete
  async remove(id: number, userId: number) {
    const client = await this.prisma.client.findUnique({ where: { id } });
    if (!client) throw new NotFoundException(`Client with ID ${id} not found`);

    return this.prisma.client.update({
      where: { id },
      data: {
        isActive: false,
        updatedBy: userId,
      },
    });
  }
}