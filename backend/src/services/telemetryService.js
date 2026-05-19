const { generateTelemetry } = require('../utils/telemetryMath');
const hybridOrchestrator = require('../ai-engine/hybridOrchestrator');
const syncService = require('./syncService');
const machineService = require('./machineService');
const logger = require('../utils/logger');

let ioInstance = null;

function setIoInstance(io) {
  ioInstance = io;
}

function startTelemetryLoop() {
  if (!ioInstance) {
    logger.error('Socket.io instance not set. Cannot start telemetry loop.');
    return;
  }

  setInterval(async () => {
    const telemetryData = generateTelemetry();
    
    // Process each machine's data through the Hybrid Engine
    const enrichedData = await Promise.all(telemetryData.map(async (data) => {
      // 1. Evaluate through Hybrid Engine
      const evaluation = await hybridOrchestrator.processTelemetry(data);
      
      const machineEnrichedData = {
        ...data,
        ...evaluation,
        isShutdown: machineService.getShutdownState(data.id),
        timestamp: new Date()
      };

      // 2. Save/Sync to Cloud via Edge Cache
      await syncService.saveTelemetry(machineEnrichedData);
      
      return machineEnrichedData;
    }));
    
    ioInstance.emit('telemetry', enrichedData);
    logger.debug(`Broadcasted ${enrichedData.length} hybrid-evaluated records.`);
  }, 2000);
}

module.exports = {
  setIoInstance,
  startTelemetryLoop,
};
