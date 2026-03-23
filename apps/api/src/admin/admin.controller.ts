import { Body, Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@ApiTags('admin')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('users')
  users() {
    return this.adminService.users();
  }

  @Patch('users/:id/toggle')
  toggleUser(@Param('id') id: string, @Body() body: { isActive: boolean }) {
    return this.adminService.toggleUser(id, body.isActive);
  }

  @Patch('posts/:id/moderate')
  moderatePost(@Param('id') id: string, @Body() body: { isHidden: boolean }) {
    return this.adminService.moderatePost(id, body.isHidden);
  }

  @Patch('activities/:id/approve')
  approveActivity(@Param('id') id: string, @Body() body: { approved: boolean }) {
    return this.adminService.approveActivity(id, body.approved);
  }

  @Get('metrics')
  metrics() {
    return this.adminService.metrics();
  }
}
