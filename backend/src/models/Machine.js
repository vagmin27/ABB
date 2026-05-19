const mongoose = require('mongoose');

const machineSchema = mongoose.Schema({
  machineId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  type: { type: String, required: true },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  status: { type: String, default: 'Operational' },
  isShutdown: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.models.Machine || mongoose.model('Machine', machineSchema);
