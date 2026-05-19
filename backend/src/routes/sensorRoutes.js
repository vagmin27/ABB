const express = require('express');
const sensorController = require('../controllers/sensorController');

const router = express.Router();

router.post('/', (req, res) => {
  const result = sensorController.intakeSensorData(req.body);
  if (result.success) {
    res.json({ status: 'ok' });
  } else {
    res.status(400).json({ error: result.error });
  }
});

router.get('/status', (req, res) => {
  res.json(sensorController.getSensorStatus());
});

router.post('/clear', (req, res) => {
  res.json(sensorController.clearSensor());
});

module.exports = router;
