import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppService } from './app.service';
import { TasksController } from './controllers/tasks.controller';
import { TasksService } from './services/tasks.service';
import { Task } from './entities/Task';
import { User } from './entities/User';
import { Group } from './entities/Group';
import { TaskResolution } from './entities/TaskResolution';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      entities: [Task, User, Group, TaskResolution],
      synchronize: true, // auto-creates tables (ok for dev only!)
    }),
    TypeOrmModule.forFeature([Task, User, Group, TaskResolution]),
  ],
  controllers: [AppController, TasksController],
  providers: [AppService, TasksService],
})
export class AppModule {}
