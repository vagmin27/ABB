let externalSensorData = null;

function setExternalSensorData(data) {
  externalSensorData = {
    ...data,
    receivedAt: Date.now(),
  };
}

function getExternalSensorData() {
  // Auto-expire stale external sensor data (older than 5 seconds)
  if (externalSensorData && Date.now() - externalSensorData.receivedAt > 5000) {
    externalSensorData = null;
  }
  return externalSensorData;
}

function clearExternalSensorData() {
  externalSensorData = null;
}

module.exports = {
  setExternalSensorData,
  getExternalSensorData,
  clearExternalSensorData,
};
