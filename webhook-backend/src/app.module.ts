import { Module } from '@nestjs/common';
import { WebhookHandlerModule } from './webhook-handler/webhook-handler.module';
import { ConfigModule } from '@nestjs/config';
import { CronModule } from './cron/cron.module';

@Module({
  imports: [
    WebhookHandlerModule,
    CronModule,
    ConfigModule.forRoot({ isGlobal: true }),
  ],
})
export class AppModule {}
