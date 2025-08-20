import { Group } from './Group';
import { Task, TaskType } from './Task';
import { TaskResolution } from './TaskResolution';
import { UniqueTaskCreationDto } from './dtos/unique-task-creation.dto';

export class UniqueTask extends Task {
  constructor(group: Group, data: UniqueTaskCreationDto) {
    super();

    this.group = group;
    this.name = data.name;
    this.description = data.description;
    this.value = data.value;
    this.type = TaskType.UNIQUE;
    this.variableValue = !data.value;
    this.deadline = new Date(data.deadline);
    this.finished = false;
    this.assigned = data.assigned;
    if (data.id) this.id = data.id;
  }

  resolve(value?: number): TaskResolution {
    this.finished = true;
    return super.resolve(value);
  }
}
