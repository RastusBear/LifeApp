import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';
import { TaskType } from 'src/entities/Task';

export class GetTaskFilterDto {
  @IsEnum(TaskType)
  @IsOptional()
  @ApiPropertyOptional()
  type?: TaskType;
}
