import { Controller, Get, UseGuards } from '@nestjs/common';
import { BidStatusService } from './bid-status.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { PermissionGuard } from 'src/common/guards/permission.guard';
import { Permissions } from 'src/common/decorators/permissions.decorator';
import { Public } from 'src/common/decorators/public.decorator';

@UseGuards(JwtAuthGuard, PermissionGuard)
@Controller('bid-status')
export class BidStatusController {
  constructor(private readonly bidStatusService: BidStatusService) {}

  @Get()
   @Public()
  async findAll() {
    return this.bidStatusService.findAll();
  }
}