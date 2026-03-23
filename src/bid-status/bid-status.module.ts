import { Module } from '@nestjs/common';
import { BidStatusService } from './bid-status.service';
import { BidStatusController } from './bid-status.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [BidStatusController],
  providers: [BidStatusService],
  exports: [BidStatusService],
})
export class BidStatusModule {}