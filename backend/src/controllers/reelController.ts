import type { Response } from 'express';
import { ReelSchema } from '../validators/index.ts';
import * as reelService from '../services/reelService.ts';
import { AppError, asyncHandler } from '../utils/errors.ts';
import type { AuthRequest } from '../middleware/auth.ts';

export const getReels = asyncHandler(async (req: AuthRequest, res: Response) => {
  const published = req.query.published !== 'false';
  const reels = await reelService.getReels(published);

  res.json({
    success: true,
    data: reels,
    timestamp: new Date().toISOString(),
  });
});

export const getReelById = asyncHandler(async (req: AuthRequest, res: Response) => {
  const reel = await reelService.getReelById(req.params.id);

  if (!reel) {
    throw new AppError(404, 'Reel not found');
  }

  res.json({
    success: true,
    data: reel,
    timestamp: new Date().toISOString(),
  });
});

export const getFeaturedReels = asyncHandler(async (req: AuthRequest, res: Response) => {
  const limit = req.query.limit ? parseInt(req.query.limit as string) : 5;
  const reels = await reelService.getFeaturedReels(limit);

  res.json({
    success: true,
    data: reels,
    timestamp: new Date().toISOString(),
  });
});

export const createReel = asyncHandler(async (req: AuthRequest, res: Response) => {
  const body = ReelSchema.parse(req.body);
  const reel = await reelService.createReel(body);

  res.status(201).json({
    success: true,
    data: reel,
    timestamp: new Date().toISOString(),
  });
});

export const updateReel = asyncHandler(async (req: AuthRequest, res: Response) => {
  const body = ReelSchema.partial().parse(req.body);
  const reel = await reelService.updateReel(req.params.id, body);

  if (!reel) {
    throw new AppError(404, 'Reel not found');
  }

  res.json({
    success: true,
    data: reel,
    timestamp: new Date().toISOString(),
  });
});

export const deleteReel = asyncHandler(async (req: AuthRequest, res: Response) => {
  const deleted = await reelService.deleteReel(req.params.id);

  if (!deleted) {
    throw new AppError(404, 'Reel not found');
  }

  res.json({
    success: true,
    message: 'Reel deleted successfully',
    timestamp: new Date().toISOString(),
  });
});
