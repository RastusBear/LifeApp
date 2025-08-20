import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { User } from './User';
import { Task } from './Task';

@Entity()
export class Group {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToMany(() => User, (user) => user.group)
  users: User[];

  @OneToMany(() => Task, (task) => task.group)
  tasks: Task[];

  @Column()
  points: number;
}
