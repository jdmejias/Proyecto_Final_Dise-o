import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { CreateCommentDto } from './dto/create-comment.dto';
import { CreateReactionDto } from './dto/create-reaction.dto';
import { CreateRecommendationDto } from './dto/create-recommendation.dto';

@Injectable()
export class CommunityService {
  constructor(private readonly prisma: PrismaService) {}

  listPosts() {
    return this.prisma.post.findMany({
      where: { isHidden: false },
      include: {
        author: { select: { id: true, fullName: true, photoUrl: true, city: true } },
        comments: {
          include: { author: { select: { id: true, fullName: true } } },
          orderBy: { createdAt: 'asc' },
        },
        reactions: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  createPost(userId: string, payload: CreatePostDto) {
    return this.prisma.post.create({
      data: {
        authorId: userId,
        content: payload.content,
        images: payload.images ?? [],
      },
    });
  }

  createComment(postId: string, userId: string, payload: CreateCommentDto) {
    return this.prisma.comment.create({
      data: {
        postId,
        authorId: userId,
        content: payload.content,
      },
    });
  }

  createReaction(postId: string, userId: string, payload: CreateReactionDto) {
    return this.prisma.reaction.upsert({
      where: {
        postId_userId: {
          postId,
          userId,
        },
      },
      update: { type: payload.type },
      create: {
        postId,
        userId,
        type: payload.type,
      },
    });
  }

  createRecommendation(fromUserId: string, payload: CreateRecommendationDto) {
    return this.prisma.recommendation.create({
      data: {
        fromUserId,
        toUserId: payload.toUserId,
        message: payload.message,
      },
    });
  }
}
