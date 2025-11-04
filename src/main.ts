import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { WsAdapter } from '@nestjs/platform-ws';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useWebSocketAdapter(new WsAdapter(app));
  await app.listen(3000);
  console.log('Application is running on: http://localhost:3000');
  console.log('WebSocket endpoints:');
  console.log('  - SLAM: ws://localhost:3000/api/slam');
  console.log('  - Notifications: ws://localhost:3000/api/notifications');
}
bootstrap();
