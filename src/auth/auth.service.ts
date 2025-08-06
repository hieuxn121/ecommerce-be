// src/auth/auth.service.ts
import { Injectable, ForbiddenException } from '@nestjs/common';
import { SignupDto, SigninDto } from './dto/auth.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { Role } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService) {}

  async signup(dto: SignupDto) {
    const hash = await bcrypt.hash(dto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        password: hash,
        name: dto.name,
      },
    });

    return this.signToken(user.id, user.email, Role.CUSTOMER);
  }

  async signin(dto: SigninDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (!user) throw new ForbiddenException('Email not found');

    const pwMatches = await bcrypt.compare(dto.password, user.password);
    if (!pwMatches) throw new ForbiddenException('Password incorrect');

    return this.signToken(user.id, user.email, user.role);
  }

  async signToken(userId: string, email: string, role: Role): Promise<{ access_token: string }> {
    const payload = { sub: userId, email, role };
    const token = await this.jwt.signAsync(payload);
    return { access_token: token };
  }
}
