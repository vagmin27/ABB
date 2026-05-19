const mongoose = require('mongoose');

const telemetrySchema = mongoose.Schema({
  machineId: { type: String, required: true },
  temperature: { type: Number },
  vibration: { type: Number },
  pressure: { type: Number },
  power: { type: Number },
  timestamp: { type: Date, default: Date.now },
  ai_status: { type: String, default: 'Normal' },
  anomaly_score: { type: Number, default: 0 }
});

module.exports = mongoose.models.Telemetry || mongoose.model('Telemetry', telemetrySchema);
