import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, Request } from '@nestjs/common';
import { BidService } from './bid.service';
import { CreateBidDto } from './dto/create-bid.dto';
import { UpdateBidDto } from './dto/update-bid.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { PermissionGuard } from 'src/common/guards/permission.guard';
import { Permissions } from 'src/common/decorators/permissions.decorator';
import { Public } from 'src/common/decorators/public.decorator';

@UseGuards(JwtAuthGuard, PermissionGuard)
@Controller('bids')
export class BidController {
  constructor(private readonly bidService: BidService) {}

  @Post()
  @Permissions('BID_ADD')
  create(@Body() createBidDto: CreateBidDto, @Req() req) {
    // console.log(req.user)
    return this.bidService.create(createBidDto, req.user.userId);
  }

  @Get()
    @Public()
  @Permissions('BID_GET_ALL')
  findAll() {
    return this.bidService.findAll();
  }

  @Patch(':id')
  @Permissions('BID_UPDATE')
  update(@Param('id') id: string, @Body() updateBidDto: UpdateBidDto, @Req() req) {
    return this.bidService.update(+id, updateBidDto, req.user.id);
  }

@Delete(':id')
@Permissions('BID_DELETE')
remove(@Param('id') id: string, @Request() req) {
  const userId = req.user.userId;
  return this.bidService.remove(+id, userId);
}
}