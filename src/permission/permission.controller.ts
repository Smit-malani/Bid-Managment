import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { PermissionService } from './permission.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('permission')
export class PermissionController {
  constructor(private readonly permissionService: PermissionService) {}

  @Get()
  async getAllPermissions() {
    return this.permissionService.findAll();
  }

  @Get('my')
  getMyPermissions(@Request() req) {
    return this.permissionService.getPermissionsByUser(req.user.userId);
  }
}
