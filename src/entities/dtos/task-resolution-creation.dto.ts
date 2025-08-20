import { Task } from '../Task';

export class TaskResolutionCreationDto {
  pointsDelta: number;
  resolvedAt: Date;
  task: Task;
}
