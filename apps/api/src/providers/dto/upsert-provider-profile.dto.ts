import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpsertProviderProfileDto {
  @IsString()
  @MaxLength(120)
  organizationName!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  website?: string;
}
