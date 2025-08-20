import { Group } from './Group';
import { Task, TaskType } from './Task';
import { InfiniteTaskCreationDto } from './dtos/infinite-task-creation.dto';

export class InfiniteTask extends Task {
  constructor(group: Group, data: InfiniteTaskCreationDto) {
    super();

    this.group = group;
    this.name = data.name;
    this.description = data.description;
    this.value = data.value;
    this.type = TaskType.INFINITE;
    this.variableValue = !data.value;
    this.assigned = data.assigned;
    if (data.id) this.id = data.id;
  }
}
