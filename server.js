import {WebSocketServer, WebSocket} from 'ws';

const wss = new WebSocketServer({ port: 8080 });

// 0 = CONNECTING 
// 1 = OPEN
// 2 = CLOSING
// 3 = CLOSED

// Listen for connection events
wss.on('connection', (socket, request) => {
    const ip = request.socket.remoteAddress;

    socket.on('message', (rawData) => {
        const message = rawData.toString();
        console.log({rawData});

        wss.clients.forEach((client) => {
            if(client.readyState === client.OPEN) {
                client.send(`server Broadcast: ${message}`);
            }
        }); 
        
    });

    socket.on('error', (error) => {
        console.error(`Error from client ${ip}:`, error.message);
    });

    socket.on('close', () => {
        console.log(`Client ${ip} disconnected`);
    });
});

console.log('WebSocket server is running on ws://localhost:8080');