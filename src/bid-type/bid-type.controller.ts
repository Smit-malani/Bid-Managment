import { 
  Controller, Get, Post, Body, Put, Param, Delete, 
  UseGuards, Req, ParseIntPipe 
} from '@nestjs/common';
import { BidTypeService } from './bid-type.service';
import { CreateBidTypeDto } from './dto/create-bid-type.dto';
import { UpdateBidTypeDto } from './dto/update-bid-type.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { PermissionGuard } from 'src/common/guards/permission.guard';
import { Permissions } from 'src/common/decorators/permissions.decorator';
import { Public } from 'src/common/decorators/public.decorator';

@UseGuards(JwtAuthGuard, PermissionGuard)
@Controller('bid-type')
export class BidTypeController {
  constructor(private readonly bidTypeService: BidTypeService) {}

  @Post()
  @Permissions('BID_TYPE_ADD')
  async create(@Body() dto: CreateBidTypeDto, @Req() req) {
    return this.bidTypeService.create(dto, req.user.userId);
  }

  @Get()
   @Public()
  async findAll() {
    return this.bidTypeService.findAll();
  }

  @Put(':id')
  @Permissions('BID_TYPE_UPDATE')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBidTypeDto,
    @Req() req,
  ) {
    return this.bidTypeService.update(id, dto, req.user.userId);
  }

  @Delete(':id')
  @Permissions('BID_TYPE_DELETE')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.bidTypeService.remove(id);
  }
}