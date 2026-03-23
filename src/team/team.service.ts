import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';

@Injectable()
export class TeamService {
  constructor(private prisma: PrismaService) {}

  //Create team API
  async createTeam(dto: CreateTeamDto) {
    const existing = await this.prisma.team.findFirst({
      where: { teamName: dto.teamName },
    });

    if (existing) {
      throw new BadRequestException('Team already exists');
    }

    const newTeam = await this.prisma.team.create({
      data: {
        teamName: dto.teamName,
      },
    });

    return {
      team: newTeam,
      message: 'Team created successfully',
      success: true,
    };
  }

  //Get team API
  async getallTeam(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

  const [teams, total] = await this.prisma.$transaction([
    this.prisma.team.findMany({
      where:{
        teamName:{
          not: 'Super Team'
        }
      },
      skip,
      take: limit,
      orderBy: {
        id: 'desc', // latest first
      },
      include: {
        _count: {
          select: {
            users: true,
            bids: true,
          },
        },
      },
    }),
    this.prisma.team.count(),
  ]);

 return {
    team: teams,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
    message: 'All teams fetched successfully',
    success: true,

    };
  }

  //Get Team By ID API
  async getTeamById(id: number) {
    const team = await this.prisma.team.findUnique({
      where: { id },
      include: {
        users: true,
        bids: true,
      },
    });

    if (!team) {
      throw new NotFoundException('Team not found');
    }

    return {
      team,
      message: 'Team fetched successfully',
      success: true,
    };
  }

  //Update Team API
  async updateTeam(id: number, dto: UpdateTeamDto) {
    const team = await this.prisma.team.findUnique({
      where: { id },
    });

    if (!team) {
      throw new NotFoundException('Team not found');
    }

    const updatedTeam = await this.prisma.team.update({
      where: { id },
      data: dto,
    });

    return {
      team: updatedTeam,
      message: 'Team updated successfully',
      success: true,
    };
  }

  // Delete Team API
  async deleteTeam(id: number) {
    const team = await this.prisma.team.findUnique({
      where: { id },
    });

    if (!team) {
      throw new NotFoundException('Team not found');
    }

    const userCount = await this.prisma.user.count({
      where: { teamId: id },
    });

    if (userCount > 0) {
      throw new BadRequestException(
        'Cannot delete team. Users are assigned to it.',
      );
    }

    const bidCount = await this.prisma.bid.count({
      where: { teamId: id },
    });

    if (bidCount > 0) {
      throw new BadRequestException(
        'Cannot delete team. Bids are assigned to it.',
      );
    }

    const deletedTeam = await this.prisma.team.delete({
      where: { id },
    });

    return {
      team: deletedTeam,
      message: 'Team deleted successfully',
      success: true,
    };
  }
}
