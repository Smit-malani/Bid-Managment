import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class MarketService {
  constructor(private prisma: PrismaService) {}

  // Fetch all seeded countries for dropdowns/filters
  async findAll() {
    return this.prisma.market.findMany({
      orderBy: { market: 'asc' }, // Sort alphabetically for easier selection
      select: {
        id: true,
        market: true,     // e.g., "United States of America - US"
        marketCode: true, // e.g., "US"
        description: true // e.g., "United States of America"
      }
    });
  }
}