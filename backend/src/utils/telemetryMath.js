const { MACHINES } = require('../data/machineProfiles');
const sensorService = require('../services/sensorService');
const machineService = require('../services/machineService');

function generateTelemetry() {
  const externalSensorData = sensorService.getExternalSensorData();

  return MACHINES.map(machine => {
    // If machine is shut down, return safe baseline values
    if (machineService.getShutdownState(machine.id)) {
      return {
        id: machine.id,
        timestamp: new Date().toISOString(),
        temperature: machine.baseTemp * 0.5,   // cooling down
        pressure: machine.basePressure * 0.1,   // depressurized
        vibration: 0.1,                          // minimal vibration
      };
    }

    // Check if external sensor is overriding this machine
    if (externalSensorData && externalSensorData.targetMachine === machine.id) {
      const ext = externalSensorData;
      return {
        id: machine.id,
        timestamp: new Date().toISOString(),
        temperature: machine.baseTemp + (ext.acceleration * 2),
        pressure: machine.basePressure * (1 + ext.acceleration * 0.05),
        vibration: ext.acceleration,
      };
    }

    // 8% chance of anomaly per tick
    const isAnomaly = Math.random() < 0.08;
    const multiplier = isAnomaly 
      ? (Math.random() > 0.5 ? (1.5 + Math.random() * 0.5) : (0.2 + Math.random() * 0.3)) 
      : 1;
    
    // Normal random fluctuations (+/- 5%)
    const fluctuate = (val) => val * (1 + (Math.random() * 0.1 - 0.05));

    return {
      id: machine.id,
      timestamp: new Date().toISOString(),
      temperature: fluctuate(machine.baseTemp) * multiplier,
      pressure: fluctuate(machine.basePressure) * multiplier,
      vibration: fluctuate(machine.baseVibration) * multiplier,
    };
  });
}

module.exports = {
  generateTelemetry,
};
