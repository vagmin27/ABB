const Joi = require('joi');
const logger = require('../logs/logger');

const telemetrySchema = Joi.object({
  id: Joi.string().required(),
  type: Joi.string().valid('Pump', 'Valve', 'Motor', 'Simulated').required(),
  temperature: Joi.number().min(-50).max(1000).required(),
  pressure: Joi.number().min(0).max(5000).required(),
  vibration: Joi.number().min(0).max(100).required(),
  status: Joi.string().valid('online', 'offline', 'warning', 'critical').default('online'),
  timestamp: Joi.number().default(Date.now)
});

const validateTelemetry = (req, res, next) => {
  const { error } = telemetrySchema.validate(req.body);
  if (error) {
    logger.warn('Telemetry validation failed', { details: error.details, ip: req.ip });
    return res.status(400).json({
      success: false,
      message: 'Invalid telemetry payload',
      errors: error.details.map(err => err.message)
    });
  }
  next();
};

const validateTelemetryData = (data) => {
  const { error, value } = telemetrySchema.validate(data);
  if (error) {
    logger.warn('Internal telemetry validation failed', { details: error.details, data });
    return { valid: false, error };
  }
  return { valid: true, value };
};

module.exports = {
  validateTelemetry,
  validateTelemetryData,
  telemetrySchema
};
