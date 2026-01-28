import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';

@Injectable()
export class TasksService {
  //   private readonly logger = new Logger(TasksService.name);

  @Cron('*/10 * * * * *')
  handleCron() {
    console.log('Called every 10 seconds');
  }
}
