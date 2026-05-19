const express = require('express');
const router = express.Router();
const os = require('os');
const syncService = require('../services/syncService');

router.get('/health', (req, res) => {
  const syncStatus = syncService.getSyncStatus();
  
  res.status(200).json({
    status: 'up',
    timestamp: new Date().toISOString(),
    system: {
      uptime: process.uptime(),
      memory: {
        total: os.totalmem(),
        free: os.freemem(),
        usage: process.memoryUsage()
      }
    },
    sync: syncStatus
  });
});

module.exports = router;
