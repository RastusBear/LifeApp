import { IsNumber, IsPositive } from 'class-validator';

export class EditGroupDto {
  @IsNumber()
  @IsPositive()
  points: number;
}
