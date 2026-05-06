# WebSockets Demo

This project is a simple WebSocket broadcast demo built with Node.js and the `ws` package.

## What it does

- Starts a WebSocket server on `ws://localhost:8080`
- Lets a browser client connect to that server
- Sends any message you type in the browser to the server
- Broadcasts that message back to every connected client
- Shows live sent and received messages in the page log

## Project files

- `server.js` - WebSocket server
- `index.html` - browser client UI
- `package.json` - project metadata and scripts

## Requirements

- Node.js 18 or newer
- npm

## How to run it

1. Install dependencies:

```bash
npm install
```

2. Start the WebSocket server:

```bash
npm run dev
```

3. Open `index.html` in your browser.

4. Type a message and click **Send**.

## Notes

- The server listens on port `8080`.
- If `8080` is already in use, stop the other app or change the port in `server.js`.
- If the browser page disconnects, it will try to reconnect automatically every 3 seconds.

## How it works

When a client sends a message, the server receives it and broadcasts it to all connected clients. This makes it useful as a small test rig for learning or debugging WebSocket behavior.

## Troubleshooting

- If the page says it is disconnected, make sure `npm run dev` is still running.
- If messages are not showing up, confirm that the browser is connecting to `ws://localhost:8080`.
- If the server will not start, check whether another process is already using port `8080`.

