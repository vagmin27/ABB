const sensorService = require('../services/sensorService');

function intakeSensorData(data) {
  const { targetMachine, acceleration, source } = data;
  const accelerationValue = Number(acceleration);

  if (targetMachine && Number.isFinite(accelerationValue)) {
    sensorService.setExternalSensorData({
      targetMachine,
      acceleration: accelerationValue,
      source: source || 'unknown',
    });
    console.log(`[SENSOR] External data for ${targetMachine}: accel=${accelerationValue.toFixed(2)} source=${source || 'unknown'}`);
    return { success: true };
  }
  return { success: false, error: 'Missing targetMachine or valid acceleration' };
}

function getSensorStatus() {
  const data = sensorService.getExternalSensorData();
  return {
    active: Boolean(data),
    data,
  };
}

function clearSensor() {
  sensorService.clearExternalSensorData();
  return { status: 'cleared' };
}

module.exports = {
  intakeSensorData,
  getSensorStatus,
  clearSensor,
};
