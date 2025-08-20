import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToClass } from 'class-transformer';
import { GetTaskFilterDto } from 'src/controllers/dtos/get-task-filter.dto';
import { EditGroupDto } from 'src/entities/dtos/edit-group.dto';
import { Group } from 'src/entities/Group';
import { Task, TaskType } from 'src/entities/Task';
import { TaskResolution } from 'src/entities/TaskResolution';
import { TASK_TYPE_TO_ENTITY_MAP } from 'src/utils/task-constructor';
import { Repository } from 'typeorm';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepo: Repository<Task>,
    @InjectRepository(Group)
    private groupRepo: Repository<Group>,
    @InjectRepository(TaskResolution)
    private taskResolutionRepo: Repository<TaskResolution>,
  ) {}

  async getGroup(groupId: number): Promise<Group> {
    const group = await this.groupRepo.findOneOrFail({
      where: { id: groupId },
    });
    return group;
  }

  async editGroup(groupId: number, data: EditGroupDto) {
    const group = await this.groupRepo.findOneOrFail({
      where: { id: groupId },
    });
    group.points = data.points;
    await this.groupRepo.save(group);
  }

  async createTask(groupId: number, type: TaskType, data: Object) {
    const group = await this.groupRepo.findOneOrFail({
      where: { id: groupId },
    });
    const constructor = TASK_TYPE_TO_ENTITY_MAP[type];
    const task = new constructor(group, data);
    await this.taskRepo.save(task);
  }

  async removeTask(groupId: number, id: number) {
    const task = await this.taskRepo.findOneOrFail({
      where: {
        id,
        group: {
          id: groupId,
        },
      },
    });
    await this.taskRepo.softDelete(task.id);
  }

  async resolveTask(groupId: number, taskId: number, points?: number) {
    const rawTask = await this.taskRepo.findOneOrFail({
      where: { id: taskId, group: { id: groupId } },
      relations: ['group'],
    });
    console.log(rawTask.id);
    const constructor = TASK_TYPE_TO_ENTITY_MAP[rawTask.type];
    console.log(constructor);
    const task = new constructor(rawTask.group, rawTask);
    const resolution = task.resolve(points);
    await this.taskResolutionRepo.save(resolution);
    await this.taskRepo.save(task);
    await this.groupRepo.save(task.group);
  }

  getTasks(groupId: number, options: GetTaskFilterDto): Promise<Task[]> {
    return this.taskRepo.find({
      where: {
        group: {
          id: groupId,
        },
        type: options.type,
        finished: false,
      },
    });
  }
}
