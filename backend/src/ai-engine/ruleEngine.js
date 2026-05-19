const logger = require('../utils/logger');

class RuleEngine {
  constructor() {
    this.thresholds = {
      temperature: { max: 80.0, min: 10.0 },
      vibration: { max: 15.0 },
      pressure: { max: 120.0, min: 20.0 }
    };
  }

  evaluate(sensorData) {
    let isAnomaly = false;
    let reason = '';

    if (sensorData.temperature > this.thresholds.temperature.max || sensorData.temperature < this.thresholds.temperature.min) {
      isAnomaly = true;
      reason += 'Temperature out of bounds. ';
    }
    
    if (sensorData.vibration > this.thresholds.vibration.max) {
      isAnomaly = true;
      reason += 'Vibration too high. ';
    }

    if (sensorData.pressure > this.thresholds.pressure.max || sensorData.pressure < this.thresholds.pressure.min) {
      isAnomaly = true;
      reason += 'Pressure out of bounds. ';
    }

    if (isAnomaly) {
      logger.warn(`Rule Engine detected anomaly: ${reason}`, { sensorData });
    }

    return {
      mode: 'RuleEngine',
      isAnomaly,
      confidence_score: 1.0, // Deterministic rules have 100% confidence
      reason: isAnomaly ? reason.trim() : 'Normal operation'
    };
  }
}

module.exports = new RuleEngine();
