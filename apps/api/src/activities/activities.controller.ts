import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ActivitiesService } from './activities.service';
import { ActivityFiltersDto } from './dto/activity-filters.dto';
import { Public } from '../common/decorators/public.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { JwtPayload } from '../common/interfaces/jwt-payload.interface';
import { CreateActivityDto } from './dto/create-activity.dto';

@ApiTags('activities')
@Controller('activities')
export class ActivitiesController {
  constructor(private readonly activitiesService: ActivitiesService) {}

  @Public()
  @Get()
  list(@Query() query: ActivityFiltersDto) {
    return this.activitiesService.list(query);
  }

  @Public()
  @Get(':id')
  detail(@Param('id') id: string) {
    return this.activitiesService.detail(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.PROVIDER, Role.ADMIN)
  @Post()
  create(@CurrentUser() user: JwtPayload, @Body() payload: CreateActivityDto) {
    return this.activitiesService.create(user.sub, payload);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.PROVIDER, Role.ADMIN)
  @Patch(':id')
  update(@Param('id') id: string, @Body() payload: Partial<CreateActivityDto>) {
    return this.activitiesService.update(id, payload);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post(':id/register')
  register(@Param('id') id: string, @CurrentUser() user: JwtPayload) {
    return this.activitiesService.register(id, user.sub);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('me/registered/list')
  myActivities(@CurrentUser() user: JwtPayload) {
    return this.activitiesService.myActivities(user.sub);
  }
}
