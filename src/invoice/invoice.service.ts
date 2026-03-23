// invoice.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';

@Injectable()
export class InvoiceService {
  constructor(private prisma: PrismaService) {}

  async create(createInvoiceDto: CreateInvoiceDto, userID: number) {
    const { bidId, ...invoiceData } = createInvoiceDto;
    const newInvoice = await this.prisma.invoice.create({
      data: {
        invoiceNo: BigInt(invoiceData.invoiceNo),
        invoiceAmount: invoiceData.invoiceAmount,
        invoiceDate: new Date(invoiceData.invoiceDate),
        invoiceStatusId: invoiceData.invoiceStatusId,
        generatedById: userID,

        isdeleted: false,
        bids: { connect: { id: bidId } },
      },
      include: { invoiceStatus: true, bids: true },
    });
    return { ...newInvoice, invoiceNo: newInvoice.invoiceNo.toString() };
  }

  // invoice.service.ts
  async findAll(userId: number) {
    return this.prisma.invoice.findMany({
      where: {
        isdeleted: false,
        // If you want team-wide visibility, you would filter by companyId here
        // instead of just the individual userId
      },
      include: {
        bids: {
          include: {
            client: true,
            company: true,
          },
        },
        invoiceStatus: true,
      },
      orderBy: {
        invoiceDate: 'desc',
      },
    });
  }

  async update(id: number, updateInvoiceDto: UpdateInvoiceDto) {
    const { bidId, ...data } = updateInvoiceDto as any;
    const updated = await this.prisma.invoice.update({
      where: { id },
      data: {
        ...data,
        invoiceDate: data.invoiceDate ? new Date(data.invoiceDate) : undefined,
        invoiceNo: data.invoiceNo ? BigInt(data.invoiceNo) : undefined,
      },
    });
    return { ...updated, invoiceNo: updated.invoiceNo.toString() };
  }

  async softDelete(id: number, userId: number) {
    return this.prisma.$transaction([
      // 1. Soft delete invoice
      this.prisma.invoice.update({
        where: { id },
        data: {
          isdeleted: true,
          deletedBy: userId,
        },
      }),

      // 2. Remove reference from bid
      this.prisma.bid.updateMany({
        where: {
          invoiceId: id,
        },
        data: {
          invoiceId: null, // ✅ VERY IMPORTANT
        },
      }),
    ]);
  }

  async findOneWithDetails(id: number) {
    return this.prisma.invoice.findFirst({
      where: {
        id: Number(id),
        isdeleted: false,
      },
      include: {
        bids: {
          include: {
            client: true,
            company: true, // ✅ ADD THIS
          },
        },
      },
    });
  }
}
