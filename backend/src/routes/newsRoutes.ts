import express from 'express';
import * as newsController from '../controllers/newsController.ts';
import { authMiddleware } from '../middleware/auth.ts';

const router = express.Router();

// Public routes
router.get('/', newsController.getAllNews);
router.get('/featured', newsController.getFeaturedNews);
router.get('/:id', newsController.getNewsById);

// Admin routes
router.post('/', authMiddleware, newsController.createNews);
router.put('/:id', authMiddleware, newsController.updateNews);
router.delete('/:id', authMiddleware, newsController.deleteNews);

export default router;
