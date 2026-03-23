import { IsString, MaxLength } from 'class-validator';

export class CreateRecommendationDto {
  @IsString()
  toUserId!: string;

  @IsString()
  @MaxLength(400)
  message!: string;
}
