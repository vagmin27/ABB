const mqtt = require('mqtt');
const logger = require('../logs/logger');

const MQTT_BROKER = process.env.MQTT_BROKER || 'mqtt://test.mosquitto.org';

const options = {
  clientId: `abb_backend_${Math.random().toString(16).slice(3)}`,
  keepalive: 60,
  reconnectPeriod: 1000,
  connectTimeout: 30 * 1000,
  clean: true,
};

logger.info(`Attempting to connect to MQTT broker at ${MQTT_BROKER}...`);

const mqttClient = mqtt.connect(MQTT_BROKER, options);

mqttClient.on('connect', () => {
  logger.info('Successfully connected to MQTT broker.');
});

mqttClient.on('reconnect', () => {
  logger.warn('Reconnecting to MQTT broker...');
});

mqttClient.on('error', (error) => {
  logger.error('MQTT connection error:', { error: error.message });
});

mqttClient.on('offline', () => {
  logger.warn('MQTT client is offline.');
});

module.exports = mqttClient;
