import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';
import { RecurrencyType } from '../Task';

export class RegularTaskCreationDto {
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

  @IsNumber()
  @IsPositive()
  @IsOptional()
  @ApiProperty()
  penalization?: number;

  @IsNumber()
  @IsPositive()
  @ApiProperty()
  recurrencyInterval: number;

  @IsEnum(RecurrencyType)
  @ApiProperty()
  recurrencyType: RecurrencyType;

  @IsString()
  @IsOptional()
  @ApiProperty()
  assigned?: string;
}
