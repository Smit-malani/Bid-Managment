import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  UseGuards,
  Req,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { ClientService } from './client.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { PermissionGuard } from 'src/common/guards/permission.guard';
import { Permissions } from 'src/common/decorators/permissions.decorator';
import { Public } from 'src/common/decorators/public.decorator';

@UseGuards(JwtAuthGuard, PermissionGuard)
@Controller('client')
export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  @Post()
  @Permissions('CLIENT_ADD')
  async create(@Body() dto: CreateClientDto, @Req() req) {
    // Pass the user ID from JWT to the service for 'addedBy'
    return this.clientService.create(dto, req.user.userId);
  }

  @Get()
   @Public()
  async getAll(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.clientService.findAll(page, limit);
  }

  @Put(':id')
  @Permissions('CLIENT_UPDATE')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateClientDto,
    @Req() req,
  ) {
    return this.clientService.update(id, dto, req.user.userId);
  }

  @Delete(':id')
  @Permissions('CLIENT_DELETE')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req) {
    return this.clientService.remove(id, req.user.userId);
  }
}
