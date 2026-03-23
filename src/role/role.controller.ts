import {
  Body,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { Controller } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { RoleService } from './role.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { Permissions } from 'src/common/decorators/permissions.decorator';
import { PermissionGuard } from 'src/common/guards/permission.guard';
import { Public } from 'src/common/decorators/public.decorator';

@UseGuards(JwtAuthGuard, PermissionGuard)
@Controller('role')
export class RoleController {
  constructor(private roleService: RoleService) {}

  //Create Role
  @Post()
  @Permissions('ROLE_ADD')
  create(@Body() dto: CreateRoleDto) {
    return this.roleService.createRole(dto);
  }

  //Get All Role
  @Get()
   @Public()
  findAll() {
    return this.roleService.getAllRole();
  }

  //Update Role
  @Put(':id')
  @Permissions('ROLE_UPDATE')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateRoleDto) {
    return this.roleService.updateRole(id, dto);
  }

  //Delete Role
  @Delete(':id')
  @Permissions('ROLE_DELETE')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.roleService.deleteRole(id);
  }
}
