import express from 'express';
import * as reelController from '../controllers/reelController.ts';
import { authMiddleware } from '../middleware/auth.ts';

const router = express.Router();

// Public routes
router.get('/', reelController.getReels);
router.get('/featured', reelController.getFeaturedReels);
router.get('/:id', reelController.getReelById);

// Admin routes
router.post('/', authMiddleware, reelController.createReel);
router.put('/:id', authMiddleware, reelController.updateReel);
router.delete('/:id', authMiddleware, reelController.deleteReel);

export default router;
