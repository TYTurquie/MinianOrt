import type { Request, Response, NextFunction } from 'express';
import { verifyToken, extractTokenFromHeaders } from '../utils/jwt.ts';
import { AppError } from '../utils/errors.ts';

export interface AuthRequest extends Request {
  admin?: {
    adminId: string;
    username: string;
  };
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.header('Authorization');
    const token = extractTokenFromHeaders(authHeader);

    if (!token) {
      throw new AppError(401, 'No token provided');
    }

    const payload = verifyToken(token);
    req.admin = {
      adminId: payload.adminId,
      username: payload.username,
    };

    next();
  } catch (error: any) {
    const status = error.statusCode || 401;
    const message = error.message || 'Unauthorized';
    res.status(status).json({
      success: false,
      error: message,
      timestamp: new Date().toISOString(),
    });
  }
};
