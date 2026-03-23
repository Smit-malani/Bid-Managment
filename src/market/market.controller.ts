import { Controller, Get, UseGuards } from '@nestjs/common';
import { MarketService } from './market.service';


@Controller('market')
export class MarketController {
  constructor(private readonly marketService: MarketService) {}

  @Get()
  async findAll() {
    return this.marketService.findAll();
  }
}