import { IsDateString, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateAgendaItemDto {
  @IsString()
  @MaxLength(120)
  title!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsDateString()
  startsAt!: string;

  @IsDateString()
  endsAt!: string;

  @IsOptional()
  @IsDateString()
  reminderAt?: string;
}
