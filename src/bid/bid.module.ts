import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';
import { BidController } from './bid.controller';
import { BidService } from './bid.service';

@Module({
  imports: [PrismaModule],
  controllers: [BidController],
  providers: [BidService],
})
export class BidModule {}
