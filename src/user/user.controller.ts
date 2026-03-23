import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PermissionGuard } from 'src/common/guards/permission.guard';
import { Permissions } from 'src/common/decorators/permissions.decorator';
import { Public } from 'src/common/decorators/public.decorator';

@UseGuards(JwtAuthGuard, PermissionGuard)
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // ✅ Only CEO can add user
  @Post()
  @Permissions('USER_ADD')
  addUser(@Body() dto: CreateUserDto) {
    return this.userService.addUser(dto);
  }

  // ✅ CEO + TeamHead can view users
  @Get()
  @Permissions('USER_GET_ALL')
  getAllUsers(
    @Query('page') page: number,
    @Query('limit') limit: number,
    @Request() req,
  ) {
    return this.userService.getAllUsers(
      Number(page) || 1,
      Number(limit) || 10,
      req.user.userId,
    );
  }

  @Get(':id')
  @Permissions('USER_GET_BY_ID')
  getUserById(@Param('id', ParseIntPipe) id: number) {
    return this.userService.getUserById(id);
  }

  // ✅ Only CEO can update user
  @Put(':id')
  @Permissions('USER_UPDATE')
  updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUserDto,
  ) {
    return this.userService.updateUser(id, dto);
  }

  // ✅ Only CEO can soft delete
  @Delete(':id')
  @Permissions('USER_DELETE')
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    return this.userService.deleteUser(id);
  }
}
