const logger = require('../utils/logger');

class SyncService {
  constructor() {
    this.buffer = [];
    this.isOnline = true; // Simulated connection state
    this.MAX_BUFFER_SIZE = 1000;
  }

  setConnectionState(state) {
    this.isOnline = state;
    logger.info(`Cloud connection state changed to: ${state ? 'ONLINE' : 'OFFLINE'}`);
    
    if (this.isOnline && this.buffer.length > 0) {
      this.flushBuffer();
    }
  }

  async saveTelemetry(data) {
    if (this.isOnline) {
      try {
        // Simulate saving to cloud/MongoDB
        // await db.collection('telemetry').insertOne(data);
        // logger.debug('Telemetry synced to cloud.');
        return true;
      } catch (error) {
        logger.error('Error syncing telemetry to cloud. Buffering locally.', { error: error.message });
        this.bufferData(data);
        return false;
      }
    } else {
      this.bufferData(data);
      return false;
    }
  }

  bufferData(data) {
    if (this.buffer.length < this.MAX_BUFFER_SIZE) {
      this.buffer.push({ ...data, bufferedAt: new Date() });
    } else {
      logger.warn('Sync buffer full. Dropping oldest telemetry data.');
      this.buffer.shift();
      this.buffer.push({ ...data, bufferedAt: new Date() });
    }
  }

  async flushBuffer() {
    logger.info(`Flushing ${this.buffer.length} items to cloud...`);
    // Simulate bulk insert
    // await db.collection('telemetry').insertMany(this.buffer);
    this.buffer = [];
    logger.info('Buffer flushed successfully.');
  }
  
  getSyncStatus() {
    return {
      isOnline: this.isOnline,
      bufferedCount: this.buffer.length
    };
  }
}

module.exports = new SyncService();
