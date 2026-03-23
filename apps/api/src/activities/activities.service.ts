import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateActivityDto } from './dto/create-activity.dto';
import { ActivityFiltersDto } from './dto/activity-filters.dto';

@Injectable()
export class ActivitiesService {
  constructor(private readonly prisma: PrismaService) {}

  async list(filters: ActivityFiltersDto) {
    return this.prisma.activity.findMany({
      where: {
        approved: true,
        isActive: true,
        city: filters.city,
        categoryId: filters.categoryId,
        mode: filters.mode,
        visibility: filters.visibility,
        startAt:
          filters.dateFrom || filters.dateTo
            ? {
                gte: filters.dateFrom ? new Date(filters.dateFrom) : undefined,
                lte: filters.dateTo ? new Date(filters.dateTo) : undefined,
              }
            : undefined,
      },
      include: {
        category: true,
        organizer: { select: { id: true, fullName: true, city: true } },
        _count: { select: { registrations: true } },
      },
      orderBy: { startAt: 'asc' },
    });
  }

  async detail(id: string) {
    const activity = await this.prisma.activity.findUnique({
      where: { id },
      include: {
        category: true,
        organizer: { select: { id: true, fullName: true, city: true } },
        registrations: {
          include: {
            user: { select: { id: true, fullName: true, city: true } },
          },
        },
      },
    });

    if (!activity) {
      throw new NotFoundException('Actividad no encontrada.');
    }

    return activity;
  }

  async create(organizerId: string, payload: CreateActivityDto) {
    return this.prisma.activity.create({
      data: {
        ...payload,
        startAt: new Date(payload.startAt),
        endAt: new Date(payload.endAt),
        visibility: payload.visibility,
        organizerId,
      },
    });
  }

  async update(id: string, payload: Partial<CreateActivityDto>) {
    return this.prisma.activity.update({
      where: { id },
      data: {
        ...payload,
        startAt: payload.startAt ? new Date(payload.startAt) : undefined,
        endAt: payload.endAt ? new Date(payload.endAt) : undefined,
      },
    });
  }

  async register(activityId: string, userId: string) {
    const activity = await this.prisma.activity.findUnique({
      where: { id: activityId },
      include: { _count: { select: { registrations: true } } },
    });

    if (!activity || !activity.isActive || !activity.approved) {
      throw new NotFoundException('Actividad no disponible.');
    }

    if (activity._count.registrations >= activity.capacity) {
      throw new BadRequestException('La actividad no tiene cupos disponibles.');
    }

    const registration = await this.prisma.activityRegistration.upsert({
      where: {
        userId_activityId: {
          userId,
          activityId,
        },
      },
      update: { status: 'REGISTERED' },
      create: {
        userId,
        activityId,
      },
    });

    await this.prisma.agendaItem.create({
      data: {
        userId,
        title: activity.title,
        startsAt: activity.startAt,
        endsAt: activity.endAt,
        sourceActivityId: activity.id,
      },
    });

    return registration;
  }

  async myActivities(userId: string) {
    return this.prisma.activityRegistration.findMany({
      where: { userId },
      include: {
        activity: {
          include: {
            category: true,
            organizer: { select: { id: true, fullName: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
