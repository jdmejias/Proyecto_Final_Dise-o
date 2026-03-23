import { IsDateString, IsEnum, IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import { ActivityMode, ActivityVisibility } from '@prisma/client';

export class CreateActivityDto {
  @IsString()
  @MaxLength(120)
  title!: string;

  @IsString()
  @MaxLength(2000)
  description!: string;

  @IsString()
  city!: string;

  @IsDateString()
  startAt!: string;

  @IsDateString()
  endAt!: string;

  @IsEnum(ActivityMode)
  mode!: ActivityMode;

  @IsOptional()
  @IsEnum(ActivityVisibility)
  visibility?: ActivityVisibility;

  @IsInt()
  @Min(1)
  capacity!: number;

  @IsString()
  categoryId!: string;
}
