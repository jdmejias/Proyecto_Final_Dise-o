import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CalendarQueryDto } from './dto/calendar-query.dto';
import { CreateAgendaItemDto } from './dto/create-agenda-item.dto';

@Injectable()
export class CalendarService {
  constructor(private readonly prisma: PrismaService) {}

  getRange(userId: string, query: CalendarQueryDto) {
    return this.prisma.agendaItem.findMany({
      where: {
        userId,
        startsAt: {
          gte: new Date(query.start),
          lte: new Date(query.end),
        },
      },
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

  createManual(userId: string, payload: CreateAgendaItemDto) {
    return this.prisma.agendaItem.create({
      data: {
        userId,
        title: payload.title,
        description: payload.description,
        startsAt: new Date(payload.startsAt),
        endsAt: new Date(payload.endsAt),
        reminderAt: payload.reminderAt ? new Date(payload.reminderAt) : undefined,
      },
    });
  }
}
