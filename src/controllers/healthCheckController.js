const express = require('express');
const router = express.Router();
const emailService = require('../services/emailService');

// Health check route
router.get('/', async (req, res) => {
  try {
    await emailService.verifyConnection();
    res.status(200).send('Notification service is healthy');
  } catch (error) {
    console.error('Health check failed:', error);
    res.status(500).send('Notification service is not healthy');
  }
});

module.exports = router;
