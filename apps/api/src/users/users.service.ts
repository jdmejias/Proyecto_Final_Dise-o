import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getProfile(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        role: true,
        fullName: true,
        photoUrl: true,
        ageRange: true,
        city: true,
        interests: true,
        bio: true,
      },
    });
  }

  async updateProfile(userId: string, payload: UpdateProfileDto) {
    return this.prisma.user.update({
      where: { id: userId },
      data: payload,
      select: {
        id: true,
        email: true,
        role: true,
        fullName: true,
        photoUrl: true,
        ageRange: true,
        city: true,
        interests: true,
        bio: true,
      },
    });
  }

  async getActivityHistory(userId: string) {
    return this.prisma.activityRegistration.findMany({
      where: { userId },
      include: {
        activity: {
          include: {
            category: true,
            organizer: { select: { id: true, fullName: true, city: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getPersonalAgenda(userId: string) {
    return this.prisma.agendaItem.findMany({
      where: { userId },
      include: {
        sourceActivity: {
          include: {
            category: true,
            organizer: { select: { id: true, fullName: true } },
          },
        },
      },
      orderBy: { startsAt: 'asc' },
    });
  }
}
