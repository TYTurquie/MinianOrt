import express from 'express';
import * as bannerController from '../controllers/bannerController.ts';
import { authMiddleware } from '../middleware/auth.ts';

const router = express.Router();

// Public routes
router.get('/', bannerController.getBanners);
router.get('/:id', bannerController.getBannerById);

// Admin routes
router.post('/', authMiddleware, bannerController.createBanner);
router.put('/:id', authMiddleware, bannerController.updateBanner);
router.delete('/:id', authMiddleware, bannerController.deleteBanner);

export default router;
