const rateLimit = require('express-rate-limit');
const logger = require('../logs/logger');

const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // limit each IP to 1000 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res, next, options) => {
    logger.warn('Global rate limit exceeded', { ip: req.ip });
    res.status(options.statusCode).send(options.message);
  }
});

const telemetryLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 300, // higher limit for telemetry burst ingestion
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res, next, options) => {
    logger.warn('Telemetry rate limit exceeded', { ip: req.ip });
    res.status(options.statusCode).send(options.message);
  }
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // Strict limit for auth endpoints to prevent brute-force
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res, next, options) => {
    logger.warn('Auth rate limit exceeded', { ip: req.ip });
    res.status(options.statusCode).send(options.message);
  }
});

module.exports = {
  globalLimiter,
  telemetryLimiter,
  authLimiter
};
