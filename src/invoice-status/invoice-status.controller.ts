// invoice-status.controller.ts
import { Controller, Get } from '@nestjs/common';
import { InvoiceStatusService } from './invoice-status.service';

@Controller('invoice-status')
export class InvoiceStatusController {
  constructor(private readonly statusService: InvoiceStatusService) {}

  @Get()
  findAll() {
    return this.statusService.findAll();
  }
}