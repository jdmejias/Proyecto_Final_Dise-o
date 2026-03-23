import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CalendarService } from './calendar.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { JwtPayload } from '../common/interfaces/jwt-payload.interface';
import { CalendarQueryDto } from './dto/calendar-query.dto';
import { CreateAgendaItemDto } from './dto/create-agenda-item.dto';

@ApiTags('calendar')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('calendar')
export class CalendarController {
  constructor(private readonly calendarService: CalendarService) {}

  @Get('range')
  getRange(@CurrentUser() user: JwtPayload, @Query() query: CalendarQueryDto) {
    return this.calendarService.getRange(user.sub, query);
  }

  @Post('items')
  createManual(@CurrentUser() user: JwtPayload, @Body() payload: CreateAgendaItemDto) {
    return this.calendarService.createManual(user.sub, payload);
  }
}
