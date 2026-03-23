import { Module } from '@nestjs/common';
import { BidTypeService } from './bid-type.service';
import { BidTypeController } from './bid-type.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [BidTypeController],
  providers: [BidTypeService],
})
export class BidTypeModule {}