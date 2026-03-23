import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateBidDto } from './dto/create-bid.dto';
import { UpdateBidDto } from './dto/update-bid.dto';

@Injectable()
export class BidService {
  constructor(private prisma: PrismaService) {}

  async create(createBidDto: CreateBidDto, userId: number) {
    if (!userId) {
      throw new BadRequestException('User ID is missing from request.');
    }

    let statusId = createBidDto.bidStatusId;
    if (!statusId) {
      const pendingStatus = await this.prisma.bidStatus.findFirst({
        where: { statusName: 'Pending' },
      });
      statusId = pendingStatus?.id ?? 1;
    }

    return this.prisma.bid.create({
      data: {
        // Use the raw ID fields (ending in Id) as defined in your schema
        bidName: createBidDto.bidName,
        bidValue: createBidDto.bidValue,
        teamId: Number(createBidDto.teamId),
        companyId: Number(createBidDto.companyId),
        clientId: Number(createBidDto.clientId),
        marketId: Number(createBidDto.marketId),
        CO: createBidDto.CO,
        bidTypeId: Number(createBidDto.bidTypeId),
        bidStatusId: Number(statusId),

        // Audit fields
        createdBy: userId,
        lastUpdatedBy: userId,

        createdAt: new Date(),
        updateAt: new Date(),

        // Defaults
        projectNote: createBidDto.projectNote ?? '',
        dateOfWon: new Date(0),
        projectCode: '',
        closedTotal: '',
      },
    });
  }
  async findAll() {
    return this.prisma.bid.findMany({
      where: { isdeleted: false },
      include: {
        team: true,
        company: true,
        client: true,
        market: true,
        bidType: true,
        bidStatus: true,
        invoice: {
        where: {
          isdeleted: false, // ✅ IMPORTANT
        },
      },
      },
    });
  }

async update(id: number, updateBidDto: UpdateBidDto, userId: number) {
  const existingBid = await this.prisma.bid.findUnique({
    where: { id, isdeleted: false },
    include: { bidStatus: true },
  });

  if (!existingBid) throw new NotFoundException('Bid not found');

  const newStatusId = updateBidDto.bidStatusId || existingBid.bidStatusId;

  const targetStatus = await this.prisma.bidStatus.findUnique({
    where: { id: newStatusId },
  });

  // ✅ Detect status change to "Won"
  const isBecomingWon =
    targetStatus?.statusName === 'Won' &&
    existingBid.bidStatus?.statusName !== 'Won';

  // 1. Validation for "Won" fields
  if (
    (updateBidDto.projectCode || updateBidDto.closedTotal) &&
    targetStatus?.statusName !== 'Won'
  ) {
    throw new BadRequestException(
      'Project Code and Closed Total can only be set when status is "Won"',
    );
  }

  // 2. Validation for "Closed" fields
  if (updateBidDto.invoiceId && targetStatus?.statusName !== 'Closed') {
    throw new BadRequestException(
      'Invoice ID can only be set when status is "Closed"',
    );
  }

  return this.prisma.bid.update({
    where: { id },
    data: {
      ...updateBidDto,

      // ✅ AUTO SET dateOfWon
      ...(isBecomingWon && {
        dateOfWon: new Date(),
      }),

      lastUpdatedBy: userId,
      updateAt: new Date(),
    },
  });
}

  async remove(id: number, userId: number) {
    return this.prisma.$transaction([
      // 1. Soft delete bid
      this.prisma.bid.update({
        where: { id },
        data: { isdeleted: true },
      }),

      // 2. Soft delete related invoices + track who deleted
      this.prisma.invoice.updateMany({
        where: {
          bids: {
            some: { id: id },
          },
        },
        data: {
          isdeleted: true,
          deletedBy: userId, // ✅ important
        },
      }),
    ]);
  }
}
