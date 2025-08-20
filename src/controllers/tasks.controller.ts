import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { TasksService } from 'src/services/tasks.service';
import { GetTaskFilterDto } from './dtos/get-task-filter.dto';
import { TaskType } from 'src/entities/Task';
import { InfiniteTaskCreationDto } from 'src/entities/dtos/infinite-task-creation.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { EditGroupDto } from 'src/entities/dtos/edit-group.dto';
import { RegularTaskCreationDto } from 'src/entities/dtos/regular-task-creation.dto';
import { UniqueTaskCreationDto } from 'src/entities/dtos/unique-task-creation.dto';
import { RewardCreationDto } from 'src/entities/dtos/reward-creation.dto';

@Controller()
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get('groups/:groupId')
  @ApiBearerAuth()
  getGroup(@Param('groupId') groupId: number) {
    return this.tasksService.getGroup(groupId);
  }

  @Patch('groups/:groupId')
  @ApiBearerAuth()
  patchGroup(@Param('groupId') groupId: number, @Body() data: EditGroupDto) {
    return this.tasksService.editGroup(groupId, data);
  }

  @Post('groups/:groupId/tasks/infinite')
  @ApiBearerAuth()
  createInfiniteTask(
    @Param('groupId') groupId: number,
    @Body() data: InfiniteTaskCreationDto,
  ) {
    return this.tasksService.createTask(groupId, TaskType.INFINITE, data);
  }

  @Post('groups/:groupId/tasks/bad')
  @ApiBearerAuth()
  createBadTask(
    @Param('groupId') groupId: number,
    @Body() data: InfiniteTaskCreationDto,
  ) {
    return this.tasksService.createTask(groupId, TaskType.BAD, data);
  }

  @Post('groups/:groupId/tasks/reward')
  @ApiBearerAuth()
  createReward(
    @Param('groupId') groupId: number,
    @Body() data: RewardCreationDto,
  ) {
    return this.tasksService.createTask(groupId, TaskType.REWARD, data);
  }

  @Post('groups/:groupId/tasks/regular')
  @ApiBearerAuth()
  createRegularTask(
    @Param('groupId') groupId: number,
    @Body() data: RegularTaskCreationDto,
  ) {
    return this.tasksService.createTask(groupId, TaskType.REGULAR, data);
  }

  @Post('groups/:groupId/tasks/unique')
  @ApiBearerAuth()
  createUniqueTask(
    @Param('groupId') groupId: number,
    @Body() data: UniqueTaskCreationDto,
  ) {
    return this.tasksService.createTask(groupId, TaskType.UNIQUE, data);
  }

  @Delete('groups/:groupId/tasks/:taskId')
  @ApiBearerAuth()
  removeTask(
    @Param('groupId') groupId: number,
    @Param('taskId') taskId: number,
  ) {
    return this.tasksService.removeTask(groupId, taskId);
  }

  @Post('groups/:groupId/tasks/:taskId/resolve')
  @ApiBearerAuth()
  resolveTask(
    @Param('groupId') groupId: number,
    @Param('taskId') taskId: number,
    @Query('points') points?: number,
  ) {
    return this.tasksService.resolveTask(groupId, taskId, points);
  }

  @Get('groups/:groupId/tasks')
  @ApiBearerAuth()
  getTasks(
    @Param('groupId') groupId: number,
    @Query() options: GetTaskFilterDto,
  ) {
    return this.tasksService.getTasks(groupId, options);
  }
}
