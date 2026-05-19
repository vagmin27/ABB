const express = require('express');

const {
  getAIInsights,
  generateCopilotResponse
} = require('../controllers/aiController');

const {
  verifyToken
} = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/insights/:machineId', verifyToken, getAIInsights);

router.post('/copilot', verifyToken, generateCopilotResponse);

module.exports = router;