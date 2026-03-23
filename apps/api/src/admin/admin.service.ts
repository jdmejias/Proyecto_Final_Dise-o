import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  users() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        email: true,
        role: true,
        fullName: true,
        city: true,
        isActive: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  toggleUser(id: string, isActive: boolean) {
    return this.prisma.user.update({ where: { id }, data: { isActive } });
  }

  moderatePost(id: string, isHidden: boolean) {
    return this.prisma.post.update({ where: { id }, data: { isHidden } });
  }

  approveActivity(id: string, approved: boolean) {
    return this.prisma.activity.update({ where: { id }, data: { approved } });
  }

  metrics() {
    return Promise.all([
      this.prisma.user.count(),
      this.prisma.activity.count(),
      this.prisma.activityRegistration.count(),
      this.prisma.post.count(),
    ]).then(([users, activities, registrations, posts]) => ({
      users,
      activities,
      registrations,
      posts,
    }));
  }
}
