import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Task } from './Task';
import { TaskResolutionCreationDto } from './dtos/task-resolution-creation.dto';

@Entity()
export class TaskResolution {
  constructor(data?: TaskResolutionCreationDto) {
    if (!data) return;
    this.task = data.task;
    this.pointsDelta = data.pointsDelta;
    this.resolvedAt = data.resolvedAt;
  }

  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Task)
  task: Task;

  @Column()
  pointsDelta: number;

  @Column('datetime')
  resolvedAt: Date;
}
