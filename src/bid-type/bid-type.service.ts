import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateBidTypeDto } from './dto/create-bid-type.dto';
import { UpdateBidTypeDto } from './dto/update-bid-type.dto';

@Injectable()
export class BidTypeService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateBidTypeDto, userId: number) {
    return this.prisma.bidType.create({
      data: {
        bidType: dto.bidType,
        bidCategory: dto.bidCategory,
        createdBy: userId,
        updatedBy: userId,
        createdAt: new Date().toISOString(), // Schema requires String
        updatedAt: Math.floor(Date.now() / 1000), // Schema requires Int
      },
    });
  }

  async findAll() {
    return this.prisma.bidType.findMany({
      orderBy: { id: 'desc' },
    });
  }

  async update(id: number, dto: UpdateBidTypeDto, userId: number) {
    const exists = await this.prisma.bidType.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException(`BidType with ID ${id} not found`);

    return this.prisma.bidType.update({
      where: { id },
      data: {
        ...dto,
        updatedBy: userId,
        updatedAt: Math.floor(Date.now() / 1000),
      },
    });
  }

  async remove(id: number) {
    const exists = await this.prisma.bidType.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException(`BidType with ID ${id} not found`);

    return this.prisma.bidType.delete({ where: { id } });
  }
}