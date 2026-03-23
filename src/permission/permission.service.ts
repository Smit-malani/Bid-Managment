import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class PermissionService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const permissions = await this.prisma.permission.findMany({
      orderBy: {
        name: 'asc', 
      },
    });

    return {
      success: true,
      permissions,
      message: 'All permissions retrieved successfully',
    };
  }

  async getPermissionsByUser(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        role: {
          include: {
            permissions: {
              include: {
                permission: true,
              },
            },
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const permissions = user.role.permissions.map((rp) => rp.permission.key);

    return {
      success: true,
      permissions,
      message: 'All permissions fetched successfully',
    };
  }
}
