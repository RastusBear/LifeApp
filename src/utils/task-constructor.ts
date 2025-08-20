import { BadTask } from 'src/entities/BadTask';
import { InfiniteTask } from 'src/entities/InfiniteTask';
import { RegularTask } from 'src/entities/RegularTask';
import { Reward } from 'src/entities/Reward';
import { Task, TaskType } from 'src/entities/Task';
import { UniqueTask } from 'src/entities/UniqueTask';

type TaskConstructor<T extends Task = Task> = new (...args: any[]) => T;

export const TASK_TYPE_TO_ENTITY_MAP: Record<TaskType, TaskConstructor> = {
  [TaskType.INFINITE]: InfiniteTask,
  [TaskType.REGULAR]: RegularTask,
  [TaskType.UNIQUE]: UniqueTask,
  [TaskType.BAD]: BadTask,
  [TaskType.REWARD]: Reward,
};
