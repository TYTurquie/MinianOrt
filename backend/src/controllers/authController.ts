import type { Response } from 'express';
import { AdminLoginSchema } from '../validators/index.ts';
import { getAdminByUsername, verifyPassword } from '../services/adminService.ts';
import { generateToken } from '../utils/jwt.ts';
import { AppError, asyncHandler } from '../utils/errors.ts';
import type { AuthRequest } from '../middleware/auth.ts';

export const login = asyncHandler(async (req: AuthRequest, res: Response) => {
  const body = AdminLoginSchema.parse(req.body);

  const admin = await getAdminByUsername(body.username);
  if (!admin) {
    throw new AppError(400, 'Invalid credentials');
  }

  const isPasswordValid = await verifyPassword(body.password, admin.passwordHash);
  if (!isPasswordValid) {
    throw new AppError(400, 'Invalid credentials');
  }

  const token = generateToken(admin.id, admin.username);

  res.json({
    success: true,
    data: {
      token,
      admin: {
        id: admin.id,
        username: admin.username,
        email: admin.email,
      },
    },
    timestamp: new Date().toISOString(),
  });
});

export const refreshToken = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.admin) {
    throw new AppError(401, 'Unauthorized');
  }

  const token = generateToken(req.admin.adminId, req.admin.username);

  res.json({
    success: true,
    data: { token },
    timestamp: new Date().toISOString(),
  });
});
