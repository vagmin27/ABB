const aiService = require('../services/aiService');

const getAIInsights = async (req, res, next) => {
  try {
    const { machineId } = req.params;
    // Mock interaction with AI service
    const insights = await aiService.getMachineInsights(machineId);
    res.json({ success: true, data: insights });
  } catch (error) {
    next(error);
  }
};

const generateCopilotResponse = async (req, res, next) => {
  try {
    const { prompt, context } = req.body;
    // Mock interaction with Copilot service
    const response = await aiService.processPrompt(prompt, context);
    res.json({ success: true, response });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAIInsights,
  generateCopilotResponse
};
