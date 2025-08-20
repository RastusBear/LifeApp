import {
  Column,
  DeleteDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Group } from './Group';
import { TaskResolution } from './TaskResolution';

export enum TaskType {
  INFINITE = 'infinite',
  REGULAR = 'regular',
  UNIQUE = 'unique',
  BAD = 'bad',
  REWARD = 'reward',
}

export enum RecurrencyType {
  ANNUAL = 'A',
  MONTHLY = 'M',
  DAILY = 'D',
}

@Entity()
export abstract class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  value?: number;

  @Column({ nullable: true })
  penalization?: number;

  @Column({ nullable: true })
  type: TaskType;

  @Column({ default: false })
  variableValue: boolean;

  @Column('datetime', { nullable: true })
  lastTimeResolved?: Date;

  @Column('datetime', { nullable: true })
  deadline?: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  @Column({ nullable: true })
  recurrencyType?: RecurrencyType;

  @Column({ nullable: true })
  recurrencyInterval?: number;

  @ManyToOne(() => Group, (group) => group.users, { onDelete: 'CASCADE' })
  group: Group;

  @Column({ default: false })
  finished: boolean;

  @Column({ nullable: true })
  assigned?: string;

  resolve(value?: number): TaskResolution {
    if ((!this.variableValue && !this.value) || (this.variableValue && !value))
      throw 'Error: unable to resolve value of task';

    const pointsDelta = (this.variableValue ? value : this.value) as number;

    const resolution = this.createTaskResolution(pointsDelta);
    this.group.points += resolution.pointsDelta;

    this.updateLastTimeResolved();
    return resolution;
  }

  protected updateLastTimeResolved() {
    this.lastTimeResolved = new Date();
  }

  protected createTaskResolution(pointsDelta: number): TaskResolution {
    return new TaskResolution({
      task: this,
      pointsDelta,
      resolvedAt: new Date(),
    });
  }
}
