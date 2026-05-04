const express = require('express');
const router = express.Router();
const hebcalController = require('../controllers/hebcalController');
const authMiddleware = require('../middleware/auth');

// Public routes
router.get('/calendar', hebcalController.getHebcalData);
router.get('/config', hebcalController.getHebcalConfig);

// Admin routes
router.put('/config', authMiddleware, hebcalController.updateHebcalConfig);

module.exports = router;
