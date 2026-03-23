// invoice.module.ts
import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { InvoiceStatusController } from './invoice-status.controller';
import { InvoiceStatusService } from './invoice-status.service';

@Module({
  imports: [PrismaModule],
  controllers: [InvoiceStatusController],
  providers: [InvoiceStatusService],
})
export class InvoiceStatusModule {}