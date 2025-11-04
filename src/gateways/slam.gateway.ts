import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, WebSocket } from 'ws';

@WebSocketGateway({
  path: '/api/slam',
  transports: ['websocket'],
})
export class SlamGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private intervals: Map<WebSocket, NodeJS.Timeout> = new Map();

  handleConnection(client: WebSocket) {
    console.log('SLAM client connected');

    // Send SLAM data every second
    const interval = setInterval(() => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(
          JSON.stringify({
            pose: {
              x: Math.random() * 10,
              y: Math.random() * 10,
              theta: Math.random() * Math.PI,
            },
            map: Array.from({ length: 100 }, (_, i) => ({
              x: i % 10,
              y: Math.floor(i / 10),
              occupied: Math.random() > 0.8,
            })),
          }),
        );
      }
    }, 1000);

    this.intervals.set(client, interval);
  }

  handleDisconnect(client: WebSocket) {
    console.log('SLAM client disconnected');
    const interval = this.intervals.get(client);
    if (interval) {
      clearInterval(interval);
      this.intervals.delete(client);
    }
  }

  @SubscribeMessage('message')
  handleMessage(@ConnectedSocket() client: WebSocket, payload: any) {
    console.log('Received message from SLAM client:', payload);
    // Handle incoming messages from client if needed
    return { event: 'message', data: 'Message received' };
  }
}
