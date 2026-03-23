// invoice-status.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class InvoiceStatusService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.invoiceStatus.findMany({
      orderBy: {
        id: 'asc', // Ensures Pending (1), Shared (2), Payment Received (3) order
      },
    });
  }
}