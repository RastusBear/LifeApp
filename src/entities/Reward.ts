import { Group } from './Group';
import { Task, TaskType } from './Task';
import { TaskResolution } from './TaskResolution';
import { RewardCreationDto } from './dtos/reward-creation.dto';

export class Reward extends Task {
  constructor(group: Group, data: RewardCreationDto) {
    super();

    this.group = group;
    this.name = data.name;
    this.description = data.description;
    this.value = data.value;
    this.type = TaskType.REWARD;
    this.variableValue = !data.value;
    if (data.id) this.id = data.id;
  }

  protected createTaskResolution(pointsDelta: number): TaskResolution {
    const resolution = super.createTaskResolution(pointsDelta);
    resolution.pointsDelta = -resolution.pointsDelta;
    return resolution;
  }
}
