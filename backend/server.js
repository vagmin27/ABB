const http = require('http');
const { Server } = require('socket.io');
const app = require('./src/app');
const { PORT, CORS_ORIGIN } = require('./src/config/env');
const telemetrySocket = require('./src/websocket/telemetrySocket');
const telemetryService = require('./src/services/telemetryService');
const connectDB = require('./src/config/db');

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: CORS_ORIGIN,
    methods: ['GET', 'POST']
  }
});

// Initialize Database
connectDB();

// Initialize Sockets
telemetrySocket.setupSockets(io);

// Start Telemetry Loop
telemetryService.setIoInstance(io);
telemetryService.startTelemetryLoop();

server.listen(PORT, () => {
  console.log(`Backend Factory Simulator running on http://localhost:${PORT}`);
  console.log(`Phone Sensor Page: http://localhost:${PORT}/sensor`);
});
