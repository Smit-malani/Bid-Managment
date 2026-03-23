import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Injectable()
export class RoleService {
  constructor(private prisma: PrismaService) {}

  // Create Role API
  async createRole(dto: CreateRoleDto) {
    const existing = await this.prisma.role.findFirst({
      where: {
        OR: [{ roleName: dto.roleName }, { key: dto.key }],
      },
    });

    if (existing) {
      throw new BadRequestException('Role already exists');
    }

    const newRole = await this.prisma.role.create({
      data: {
        roleName: dto.roleName,
        key: dto.key,
        permissions: {
          create: dto.permissionIds.map((permissionId) => ({
            permission: {
              connect: { id: permissionId },
            },
          })),
        },
      },
      include: {
        permissions: {
          include: {
            permission: true,
          },
        },
      },
    });

    return {
      role: newRole,
      message: 'Role created successfully',
      success: true,
    };
  }

  // Get All Roles API
async getAllRole() {
  const roles = await this.prisma.role.findMany({
    where: {
      roleName: {
        not: 'Super Admin', // ✅ exclude this role
      },
    },
    orderBy: { id: 'desc' },
    include: {
      permissions: {
        include: {
          permission: true,
        },
      },
      _count: {
        select: { users: true },
      },
    },
  });

  return {
    role: roles,
    message: 'All roles fetched successfully',
    success: true,
  };
}

  // Update Role API
  async updateRole(id: number, dto: UpdateRoleDto) {
    // 1️⃣ Check role exists
    const role = await this.prisma.role.findUnique({
      where: { id },
    });

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    // 2️⃣ Validate unique key (if updating key)
    if (dto.key) {
      const keyExists = await this.prisma.role.findFirst({
        where: {
          key: dto.key,
          NOT: { id },
        },
      });

      if (keyExists) {
        throw new BadRequestException('Role key already exists');
      }
    }

    // 3️⃣ Validate permission IDs (if updating permissions)
    if (dto.permissionIds) {
      const permissions = await this.prisma.permission.findMany({
        where: {
          id: { in: dto.permissionIds },
        },
        select: { id: true },
      });

      if (permissions.length !== dto.permissionIds.length) {
        throw new BadRequestException('One or more permissions are invalid');
      }
    }

    // 4️⃣ Transaction for safe update
    const updatedRole = await this.prisma.$transaction(async (tx) => {
      // Update basic fields
      const roleUpdate = await tx.role.update({
        where: { id },
        data: {
          ...(dto.roleName && { roleName: dto.roleName }),
          ...(dto.key && { key: dto.key }),
        },
      });

      // If permissions provided → replace them
      if (dto.permissionIds) {
        // Delete old permissions
        await tx.rolePermission.deleteMany({
          where: { roleId: id },
        });

        // Create new permissions
        await tx.rolePermission.createMany({
          data: dto.permissionIds.map((permissionId) => ({
            roleId: id,
            permissionId,
          })),
        });
      }

      return roleUpdate;
    });

    // 5️⃣ Return updated role with permissions
    const roleWithPermissions = await this.prisma.role.findUnique({
      where: { id },
      include: {
        permissions: {
          include: {
            permission: true,
          },
        },
      },
    });

    return {
      role: roleWithPermissions,
      message: 'Role updated successfully',
      success: true,
    };
  }

  // Delete Role API
  async deleteRole(id: number) {
    // 1. Check if role exists
    const role = await this.prisma.role.findUnique({
      where: { id },
    });

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    // 2. Validation: Check if any users are using this role
    const userCount = await this.prisma.user.count({
      where: { roleId: id },
    });

    if (userCount > 0) {
      throw new BadRequestException(
        'Cannot delete role. Users are assigned to it.',
      );
    }

    // 3. Transaction: Clean up permissions THEN delete role
    return await this.prisma.$transaction(async (tx) => {
      // Remove all associated permissions first
      await tx.rolePermission.deleteMany({
        where: { roleId: id },
      });

      // Now delete the actual role
      const deletedRole = await tx.role.delete({
        where: { id },
      });

      return {
        role: deletedRole,
        message: 'Role and its permissions deleted successfully',
        success: true,
      };
    });
  }
}
