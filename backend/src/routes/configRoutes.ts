import express from 'express';
import * as configController from '../controllers/configController.ts';
import { authMiddleware } from '../middleware/auth.ts';

const router = express.Router();

// Public routes
router.get('/hebcal/cached', configController.getCachedEvents);
router.get('/settings', configController.getAppSettings);

// Admin routes
router.get('/hebcal/config', authMiddleware, configController.getConfig);
router.put('/hebcal/config', authMiddleware, configController.updateConfig);
router.get('/hebcal/events', authMiddleware, configController.getEvents);
router.put('/settings', authMiddleware, configController.updateAppSettings);

export default router;
