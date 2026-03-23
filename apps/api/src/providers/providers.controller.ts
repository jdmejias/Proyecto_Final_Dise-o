import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ProvidersService } from './providers.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { JwtPayload } from '../common/interfaces/jwt-payload.interface';
import { UpsertProviderProfileDto } from './dto/upsert-provider-profile.dto';

@ApiTags('providers')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.PROVIDER, Role.ADMIN)
@Controller('providers')
export class ProvidersController {
  constructor(private readonly providersService: ProvidersService) {}

  @Get('me')
  myProfile(@CurrentUser() user: JwtPayload) {
    return this.providersService.myProfile(user.sub);
  }

  @Post('me')
  upsertProfile(@CurrentUser() user: JwtPayload, @Body() payload: UpsertProviderProfileDto) {
    return this.providersService.upsertProfile(user.sub, payload);
  }

  @Get('dashboard')
  dashboard(@CurrentUser() user: JwtPayload) {
    return this.providersService.dashboard(user.sub);
  }
}
