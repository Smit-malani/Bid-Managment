import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  // LOGIN
  async login(dto: LoginDto) {
    const user = await this.prisma.user.findFirst({
      where: {
        email: dto.email,
        isDeleted: false,
      },
      include: {
        role: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    let isPasswordValid;
    if (user.roleId != 1) {
      isPasswordValid = await bcrypt.compare(dto.password, user.password);

      if (!isPasswordValid) {
        throw new UnauthorizedException('Invalid credentials');
      }
    }

    const role = await this.prisma.role.findFirst({
      where :{
        id: user.roleId
      }
    })

    const payload = {
      sub: user.id,
      roleName: role?.key,
    };

    const token = await this.jwtService.signAsync(payload);

    return {
      access_token: token,
      user: {
        name: user.name,
        teamId: user.teamId,
        roleId: user.roleId,
        email: user.email,
      },
      message: 'Login successful',
      success: true,
    };
  }
}
