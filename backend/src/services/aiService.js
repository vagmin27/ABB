const axios = require('axios');
const { AI_LAYER_URL } = require('../config/env');
const machineService = require('./machineService');

async function evaluateWithAILayer(telemetryData) {
  try {
    const response = await axios.post(AI_LAYER_URL, telemetryData);
    const evaluatedData = response.data;
    
    // Attach shutdown state to each machine
    const enrichedData = evaluatedData.map(d => ({
      ...d,
      isShutdown: machineService.getShutdownState(d.id),
    }));

    return enrichedData;
  } catch (error) {
    console.error('Error communicating with AI Layer:', error.message);
    const fallbackData = telemetryData.map(d => ({
      ...d,
      ai_status: 'Unknown',
      severity_score: 0,
      anomaly_source: 'none',
      copilot: null,
      isShutdown: machineService.getShutdownState(d.id),
    }));
    return fallbackData;
  }
}

async function getMachineInsights(machineId) {
  // Mock function returning static insights, would typically call AI layer
  return {
    summary: `Machine ${machineId} is currently operating normally.`,
    recommendations: [
      "Schedule routine maintenance within 30 days.",
      "Monitor vibration levels on bearing assembly."
    ]
  };
}

async function processPrompt(prompt, context) {
  // Mock function for processing user prompts via a copilot
  return `Acknowledged. Processing your request: "${prompt}" in the context of ${context}. System operating normally.`;
}

module.exports = {
  evaluateWithAILayer,
  getMachineInsights,
  processPrompt
};
