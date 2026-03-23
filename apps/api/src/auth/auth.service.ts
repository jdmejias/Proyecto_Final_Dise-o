import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { randomUUID } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(payload: RegisterDto) {
    const existing = await this.prisma.user.findUnique({ where: { email: payload.email } });
    if (existing) {
      throw new BadRequestException('El correo ya esta registrado.');
    }

    const passwordHash = await bcrypt.hash(payload.password, 10);
    const user = await this.prisma.user.create({
      data: {
        email: payload.email,
        passwordHash,
        fullName: payload.fullName,
        role: payload.role ?? Role.USER55,
        ageRange: payload.ageRange,
        city: payload.city,
        interests: payload.interests ?? [],
        bio: payload.bio,
      },
    });

    return this.issueTokens(user.id, user.email, user.role as Role);
  }

  async login(payload: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: payload.email } });
    if (!user || !user.isActive) {
      throw new UnauthorizedException('Credenciales invalidas.');
    }

    const valid = await bcrypt.compare(payload.password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException('Credenciales invalidas.');
    }

    return this.issueTokens(user.id, user.email, user.role as Role);
  }

  async refresh(payload: RefreshTokenDto) {
    try {
      const decoded = await this.jwtService.verifyAsync<{ sub: string; email: string; role: Role; tokenVersion: string }>(
        payload.refreshToken,
        { secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET') },
      );

      const user = await this.prisma.user.findUnique({ where: { id: decoded.sub } });
      if (!user || !user.isActive) {
        throw new UnauthorizedException('Refresh token invalido.');
      }

      return this.issueTokens(user.id, user.email, user.role as Role);
    } catch {
      throw new UnauthorizedException('Refresh token invalido.');
    }
  }

  async logout() {
    return { message: 'Sesion cerrada correctamente.' };
  }

  async forgotPassword(payload: ForgotPasswordDto) {
    const user = await this.prisma.user.findUnique({ where: { email: payload.email } });
    if (!user) {
      return { message: 'Si el correo existe, recibira instrucciones de recuperacion.' };
    }

    const token = randomUUID();
    await this.prisma.passwordResetToken.create({
      data: {
        token,
        userId: user.id,
        expiresAt: new Date(Date.now() + 1000 * 60 * 30),
      },
    });

    return {
      message: 'Token de recuperacion generado.',
      resetToken: token,
      note: 'En produccion este token se envia por correo.',
    };
  }

  async resetPassword(payload: ResetPasswordDto) {
    const token = await this.prisma.passwordResetToken.findUnique({ where: { token: payload.token } });
    if (!token || token.used || token.expiresAt < new Date()) {
      throw new BadRequestException('Token invalido o expirado.');
    }

    const passwordHash = await bcrypt.hash(payload.newPassword, 10);
    await this.prisma.user.update({ where: { id: token.userId }, data: { passwordHash } });
    await this.prisma.passwordResetToken.update({ where: { id: token.id }, data: { used: true } });

    return { message: 'Contrasena actualizada correctamente.' };
  }

  private async issueTokens(userId: string, email: string, role: Role) {
    const accessTtlSeconds = Number(this.configService.get<string>('JWT_ACCESS_TTL_SECONDS') ?? '900');
    const refreshTtlSeconds = Number(this.configService.get<string>('JWT_REFRESH_TTL_SECONDS') ?? '604800');

    const accessToken = await this.jwtService.signAsync(
      { sub: userId, email, role },
      {
        secret: this.configService.getOrThrow<string>('JWT_ACCESS_SECRET'),
        expiresIn: accessTtlSeconds,
      },
    );

    const refreshToken = await this.jwtService.signAsync(
      { sub: userId, email, role, tokenVersion: randomUUID() },
      {
        secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
        expiresIn: refreshTtlSeconds,
      },
    );

    return { accessToken, refreshToken };
  }
}
