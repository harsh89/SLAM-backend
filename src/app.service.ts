import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return {
      message: 'SLAM API Server',
      endpoints: {
        slam: 'ws://localhost:3000/api/slam',
        notifications: 'ws://localhost:3000/api/notifications',
      },
    };
  }
}
