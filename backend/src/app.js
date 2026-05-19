const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const helmet = require('helmet');
const { CORS_ORIGIN } = require('./config/env');
const requestLogger = require('./middlewares/requestLogger');
const { errorHandler } = require('./middlewares/errorHandler');

const sensorRoutes = require('./routes/sensorRoutes');
const aiRoutes = require('./routes/aiRoutes');
const systemRoutes = require('./routes/systemRoutes');

const app = express();

app.use(helmet());
app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());
app.use(requestLogger);

// API Routes
app.use('/api/sensor', sensorRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/system', systemRoutes);

// Phone Sensor Page
app.get('/sensor', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'sensor.html'));
});

// Serve frontend build if exists
const FRONTEND_DIST = path.join(__dirname, '..', '..', 'frontend', 'dist');
if (fs.existsSync(FRONTEND_DIST)) {
  app.use(express.static(FRONTEND_DIST));
  app.get(/^\/(?!api|socket\.io|sensor).*/, (req, res) => {
    res.sendFile(path.join(FRONTEND_DIST, 'index.html'));
  });
}

// Error handling middleware
app.use(errorHandler);

module.exports = app;
