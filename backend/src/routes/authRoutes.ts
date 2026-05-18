import express from 'express';
import * as authController from '../controllers/authController.ts';
import { authMiddleware } from '../middleware/auth.ts';

const router = express.Router();

router.post('/login', authController.login);
router.post('/refresh', authMiddleware, authController.refreshToken);

export default router;
