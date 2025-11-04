import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, WebSocket } from 'ws';

// Example of a second separate WebSocket endpoint
@WebSocketGateway({
  path: '/api/notifications',
  transports: ['websocket'],
})
export class NotificationsGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  private clients: Set<WebSocket> = new Set();

  handleConnection(client: WebSocket) {
    console.log('Notifications client connected');
    this.clients.add(client);
    this.broadcast('user_joined', { message: 'New user connected' });
  }

  handleDisconnect(client: WebSocket) {
    console.log('Notifications client disconnected');
    this.clients.delete(client);
    this.broadcast('user_left', { message: 'User disconnected' });
  }

  @SubscribeMessage('notification')
  handleNotification(@ConnectedSocket() client: WebSocket, payload: any) {
    console.log('Received notification:', payload);
    // Broadcast to all connected clients
    this.broadcast('notification', payload);
    return { event: 'notification_sent', data: payload };
  }

  private broadcast(event: string, data: any) {
    const message = JSON.stringify({ event, data });
    this.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  }
}

