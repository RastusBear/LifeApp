import { Group } from './Group';
import { RecurrencyType, Task, TaskType } from './Task';
import { RegularTaskCreationDto } from './dtos/regular-task-creation.dto';

export class RegularTask extends Task {
  constructor(group: Group, data: RegularTaskCreationDto) {
    super();

    this.group = group;
    this.name = data.name;
    this.description = data.description;
    this.value = data.value;
    this.type = TaskType.REGULAR;
    this.variableValue = !data.value;
    this.recurrencyInterval = data.recurrencyInterval;
    this.recurrencyType = data.recurrencyType;
    this.penalization = data.penalization;
    this.assigned = data.assigned;
    if (data.id) this.id = data.id;
  }

  recurrencyType: RecurrencyType;
  recurrencyInterval: number;
}
