import { IsDateString, IsEnum, IsOptional, IsString } from 'class-validator';
import { ActivityMode, ActivityVisibility } from '@prisma/client';

export class ActivityFiltersDto {
  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsString()
  categoryId?: string;

  @IsOptional()
  @IsDateString()
  dateFrom?: string;

  @IsOptional()
  @IsDateString()
  dateTo?: string;

  @IsOptional()
  @IsEnum(ActivityMode)
  mode?: ActivityMode;

  @IsOptional()
  @IsEnum(ActivityVisibility)
  visibility?: ActivityVisibility;
}
