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
  UseGuards,
} from '@nestjs/common';
import { TeamService } from './team.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { Permissions } from 'src/common/decorators/permissions.decorator';
import { PermissionGuard } from 'src/common/guards/permission.guard';
import { Public } from 'src/common/decorators/public.decorator';

@UseGuards(JwtAuthGuard, PermissionGuard)
@Controller('team')
export class TeamController {
  constructor(private teamService: TeamService) {}

  // Create Team
  @Post()
  @Permissions('TEAM_ADD')
  createTeam(@Body() dto: CreateTeamDto) {
    return this.teamService.createTeam(dto);
  }

  // Get All Teams (Pagination)
  @Get()
  @Public()
  getAllTeam(@Query('page') page: string, @Query('limit') limit: string) {
    return this.teamService.getallTeam(
      page ? parseInt(page) : 1,
      limit ? parseInt(limit) : 10,
    );
  }

  // Get Team By ID
  @Get(':id')
  @Public()
  getTeamById(@Param('id', ParseIntPipe) id: number) {
    return this.teamService.getTeamById(id);
  }

  // Update Team
  @Put(':id')
  @Permissions('TEAM_UPDATE')
  updateTeam(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTeamDto,
  ) {
    return this.teamService.updateTeam(id, dto);
  }

  // Delete Team
  @Delete(':id')
  @Permissions('TEAM_DELETE')
  deleteTeam(@Param('id', ParseIntPipe) id: number) {
    return this.teamService.deleteTeam(id);
  }
}
