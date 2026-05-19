const machineService = require('../services/machineService');

function setupSockets(io) {
  io.on('connection', (socket) => {
    console.log(`Frontend client connected: ${socket.id}`);
    
    socket.on('command:shutdown', (data) => {
      const { machineId } = data;
      if (machineService.setShutdownState(machineId, true)) {
        console.log(`[COMMAND] Emergency shutdown initiated for ${machineId} by ${socket.id}`);
        io.emit('command:ack', { 
          machineId, 
          action: 'shutdown', 
          status: 'executed',
          timestamp: new Date().toISOString()
        });
      }
    });

    socket.on('command:restart', (data) => {
      const { machineId } = data;
      if (machineService.setShutdownState(machineId, false)) {
        console.log(`[COMMAND] ${machineId} restarted by ${socket.id}`);
        io.emit('command:ack', {
          machineId,
          action: 'restart',
          status: 'executed',
          timestamp: new Date().toISOString()
        });
      }
    });

    socket.on('disconnect', () => {
      console.log(`Frontend client disconnected: ${socket.id}`);
    });
  });
}

module.exports = {
  setupSockets,
};
