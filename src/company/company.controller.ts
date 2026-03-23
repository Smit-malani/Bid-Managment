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
  DefaultValuePipe,
  ParseIntPipe,
} from '@nestjs/common';
import { CompanyService } from './company.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-comapny.dto';
import { PermissionGuard } from 'src/common/guards/permission.guard';
import { Permissions } from 'src/common/decorators/permissions.decorator';
import { Public } from 'src/common/decorators/public.decorator';

@UseGuards(JwtAuthGuard, PermissionGuard)
@Controller('company')
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @Post()
  @Permissions('COMPANY_ADD') // High security
  async create(
    @Body() dto: CreateCompanyDto,
    @Req() req, // Needed for audit tracking
  ) {
    return this.companyService.create(dto, req.user.userId);
  }

  @Get()
  @Public()
  async getAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return this.companyService.findAll(page, limit);
  }

  @Put(':id')
  @Permissions('COMPANY_UPDATE')
  async update(
    @Param('id', ParseIntPipe) id: number, // Clean validation
    @Body() dto: UpdateCompanyDto,
    @Req() req,
  ) {
    return this.companyService.update(id, dto, req.user.userId);
  }

  @Delete(':id')
  @Permissions('COMPANY_DELETE')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req) {
    // Passes the company ID and the authenticated User ID for the audit trail
    return this.companyService.remove(id, req.user.userId);
  }
}
