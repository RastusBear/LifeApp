import { Group } from './Group';
import { Task, TaskType } from './Task';
import { TaskResolution } from './TaskResolution';
import { InfiniteTaskCreationDto } from './dtos/infinite-task-creation.dto';

export class BadTask extends Task {
  constructor(group: Group, data: InfiniteTaskCreationDto) {
    super();

    this.group = group;
    this.name = data.name;
    this.description = data.description;
    this.value = data.value;
    this.type = TaskType.BAD;
    this.variableValue = !data.value;
    this.assigned = data.assigned;
    if (data.id) this.id = data.id;
  }

  protected createTaskResolution(pointsDelta: number): TaskResolution {
    const resolution = super.createTaskResolution(pointsDelta);
    resolution.pointsDelta = -resolution.pointsDelta;
    return resolution;
  }
}
