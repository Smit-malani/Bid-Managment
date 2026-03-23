import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class BidStatusService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.bidStatus.findMany({
      orderBy: { id: 'asc' }, // Keeps the logical flow: Pending -> Bid-sent -> etc.
    });
  }
}