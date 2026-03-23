import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CommunityService } from './community.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { JwtPayload } from '../common/interfaces/jwt-payload.interface';
import { CreatePostDto } from './dto/create-post.dto';
import { CreateCommentDto } from './dto/create-comment.dto';
import { CreateReactionDto } from './dto/create-reaction.dto';
import { CreateRecommendationDto } from './dto/create-recommendation.dto';

@ApiTags('community')
@Controller('community')
export class CommunityController {
  constructor(private readonly communityService: CommunityService) {}

  @Public()
  @Get('posts')
  listPosts() {
    return this.communityService.listPosts();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post('posts')
  createPost(@CurrentUser() user: JwtPayload, @Body() payload: CreatePostDto) {
    return this.communityService.createPost(user.sub, payload);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post('posts/:postId/comments')
  createComment(
    @Param('postId') postId: string,
    @CurrentUser() user: JwtPayload,
    @Body() payload: CreateCommentDto,
  ) {
    return this.communityService.createComment(postId, user.sub, payload);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post('posts/:postId/reactions')
  createReaction(
    @Param('postId') postId: string,
    @CurrentUser() user: JwtPayload,
    @Body() payload: CreateReactionDto,
  ) {
    return this.communityService.createReaction(postId, user.sub, payload);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post('recommendations')
  createRecommendation(@CurrentUser() user: JwtPayload, @Body() payload: CreateRecommendationDto) {
    return this.communityService.createRecommendation(user.sub, payload);
  }
}
