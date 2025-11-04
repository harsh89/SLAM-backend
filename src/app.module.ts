import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SlamGateway } from './gateways/slam.gateway';
import { NotificationsGateway } from './gateways/notifications.gateway';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService, SlamGateway, NotificationsGateway],
})
export class AppModule {}
