import { Module } from '@nestjs/common';
import { WebhookHandlerController } from './webhook-handler.controller';
import { WebhookHandlerService } from './webhook-handler.service';
import { DatabaseModule } from 'src/database/database.module';
import { CommitHistory } from '../entities/commitshistory.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    DatabaseModule.forRoot({
      dbName: 'webhook_db',
      entities: [CommitHistory],
    }),
    TypeOrmModule.forFeature([CommitHistory]),
  ],
  controllers: [WebhookHandlerController],
  providers: [WebhookHandlerService],
})
export class WebhookHandlerModule {}
