import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  //  ADD USER
  async addUser(dto: CreateUserDto) {
    const existing = await this.prisma.user.findFirst({
      where: {
        email: dto.email,
        isDeleted: false,
      },
    });

    if (existing) {
      throw new BadRequestException('User already exists');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const newUser = await this.prisma.user.create({
      data: {
        ...dto,
        password: hashedPassword,
      },
    });

    return {
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        access: newUser.access,
      },
      message: 'User added successfully',
      success: true,
    };
  }

  //  GET ALL USERS
  async getAllUsers(page = 1, limit = 10, loggedInUserId: number) {
    const skip = (page - 1) * limit;

    // Fetch logged-in user role
    const loggedUser = await this.prisma.user.findUnique({
      where: { id: loggedInUserId },
      include: { role: true },
    });

    if (!loggedUser) {
      throw new NotFoundException('Logged user not found');
    }

    const where: any = {
      isDeleted: false,
    };

    // 🔥 If TeamHead → only their team users
    if (loggedUser.role.roleName === 'TeamHead') {
      where.teamId = loggedUser.teamId;
    }

    const [users, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        where,
        skip,
        take: limit,
        orderBy: { id: 'desc' },
        select: {
          id: true,
          name: true,
          email: true,
          access: true,
          role: {
            select: { id:true, roleName: true },
          },
          team: {
            select: {id: true, teamName: true },
          },
        },
      }),
      this.prisma.user.count({ where }),
    ]);

    return {
      data: users,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
      message: 'Users fetched successfully',
      success: true,
    };
  }

  //  GET USER BY ID
  async getUserById(id: number) {
    const user = await this.prisma.user.findFirst({
      where: {
        id,
        isDeleted: false,
      },
      select: {
        id: true,
        name: true,
        email: true,
        access: true,
        role: {
          select: { roleName: true },
        },
        team: {
          select: { teamName: true },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return {
      user,
      message: 'User fetched successfully',
      success: true,
    };
  }

  // UPDATE USER (CEO only)
  async updateUser(id: number, dto: UpdateUserDto) {
    const user = await this.prisma.user.findFirst({
      where: { id, isDeleted: false },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: dto,
    });

    return {
      user: {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        access: updatedUser.access,
      },
      message: 'User updated successfully',
      success: true,
    };
  }

  //  SOFT DELETE
  async deleteUser(id: number) {
    const user = await this.prisma.user.findFirst({
      where: { id, isDeleted: false },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.prisma.user.update({
      where: { id },
      data: {
        isDeleted: true,
        deletedAt: new Date(),
      },
    });

    return {
      message: 'User deleted successfully',
      success: true,
    };
  }
}
