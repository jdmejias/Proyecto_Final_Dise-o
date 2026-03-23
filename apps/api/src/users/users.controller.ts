import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { JwtPayload } from '../common/interfaces/jwt-payload.interface';
import { UpdateProfileDto } from './dto/update-profile.dto';

@ApiTags('users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  getMe(@CurrentUser() user: JwtPayload) {
    return this.usersService.getProfile(user.sub);
  }

  @Patch('me')
  updateMe(@CurrentUser() user: JwtPayload, @Body() payload: UpdateProfileDto) {
    return this.usersService.updateProfile(user.sub, payload);
  }

  @Get('me/history')
  getHistory(@CurrentUser() user: JwtPayload) {
    return this.usersService.getActivityHistory(user.sub);
  }

  @Get('me/agenda')
  getAgenda(@CurrentUser() user: JwtPayload) {
    return this.usersService.getPersonalAgenda(user.sub);
  }
}
