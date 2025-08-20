import { ApiProperty } from '@nestjs/swagger';
import {
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';

export class UniqueTaskCreationDto {
  @IsNumber()
  @IsOptional()
  id?: number;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  name: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  description: string;

  @IsNumber()
  @IsPositive()
  @IsOptional()
  @ApiProperty()
  value?: number;

  @IsDateString()
  @IsOptional()
  @ApiProperty()
  deadline: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  assigned?: string;
}
