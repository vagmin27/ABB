require('dotenv').config();

module.exports = {
  PORT: Number(process.env.PORT || 4000),
  CORS_ORIGIN: process.env.CORS_ORIGIN || '*',
  AI_LAYER_URL: process.env.AI_LAYER_URL || 'http://localhost:8000/evaluate',
  MONGODB_URI: process.env.MONGODB_URI || '',
  JWT_SECRET: process.env.JWT_SECRET || 'nexus_super_secret_key_123'
};
