import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpsertProviderProfileDto } from './dto/upsert-provider-profile.dto';

@Injectable()
export class ProvidersService {
  constructor(private readonly prisma: PrismaService) {}

  myProfile(userId: string) {
    return this.prisma.providerProfile.findUnique({ where: { userId } });
  }

  upsertProfile(userId: string, payload: UpsertProviderProfileDto) {
    return this.prisma.providerProfile.upsert({
      where: { userId },
      update: payload,
      create: {
        userId,
        ...payload,
      },
    });
  }

  dashboard(userId: string) {
    return this.prisma.activity.findMany({
      where: { organizerId: userId },
      include: {
        category: true,
        _count: { select: { registrations: true } },
      },
      orderBy: { startAt: 'asc' },
    });
  }
}
