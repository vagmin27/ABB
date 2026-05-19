const axios = require('axios');
const logger = require('../utils/logger');
const ruleEngine = require('./ruleEngine');
const { AI_LAYER_URL } = require('../config/env');

class HybridOrchestrator {
  constructor() {
    this.CONFIDENCE_THRESHOLD = 0.6;
  }

  async processTelemetry(sensorData) {
    try {
      // 1. Try AI Layer (AI Layer expects an array)
      const response = await axios.post(AI_LAYER_URL, [sensorData], { timeout: 2000 });
      const aiResult = response.data[0];

      // 2. Check AI Confidence
      if (aiResult.confidence_score !== undefined && aiResult.confidence_score < this.CONFIDENCE_THRESHOLD) {
        logger.warn(`AI confidence (${aiResult.confidence_score}) below threshold (${this.CONFIDENCE_THRESHOLD}). Falling back to Rule Engine.`, { sensorData });
        return ruleEngine.evaluate(sensorData);
      }

      // Return AI prediction
      return {
        mode: 'AI',
        isAnomaly: aiResult.is_anomaly,
        confidence_score: aiResult.confidence_score || 0.9,
        failure_probability: aiResult.failure_probability || 0.1,
        reason: aiResult.reason || 'AI prediction'
      };

    } catch (error) {
      // 3. Fallback on AI layer failure (offline, timeout, error)
      logger.error('Error communicating with AI Layer. Falling back to Rule Engine.', { error: error.message });
      return ruleEngine.evaluate(sensorData);
    }
  }
}

module.exports = new HybridOrchestrator();
