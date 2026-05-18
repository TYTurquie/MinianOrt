import type { Response } from 'express';
import { BannerSchema } from '../validators/index.ts';
import * as bannerService from '../services/bannerService.ts';
import { AppError, asyncHandler } from '../utils/errors.ts';
import type { AuthRequest } from '../middleware/auth.ts';

export const getBanners = asyncHandler(async (req: AuthRequest, res: Response) => {
  const published = req.query.published !== 'false';
  const banners = await bannerService.getBanners(published);

  res.json({
    success: true,
    data: banners,
    timestamp: new Date().toISOString(),
  });
});

export const getBannerById = asyncHandler(async (req: AuthRequest, res: Response) => {
  const banner = await bannerService.getBannerById(req.params.id);

  if (!banner) {
    throw new AppError(404, 'Banner not found');
  }

  res.json({
    success: true,
    data: banner,
    timestamp: new Date().toISOString(),
  });
});

export const createBanner = asyncHandler(async (req: AuthRequest, res: Response) => {
  const body = BannerSchema.parse(req.body);
  const banner = await bannerService.createBanner(body);

  res.status(201).json({
    success: true,
    data: banner,
    timestamp: new Date().toISOString(),
  });
});

export const updateBanner = asyncHandler(async (req: AuthRequest, res: Response) => {
  const body = BannerSchema.partial().parse(req.body);
  const banner = await bannerService.updateBanner(req.params.id, body);

  if (!banner) {
    throw new AppError(404, 'Banner not found');
  }

  res.json({
    success: true,
    data: banner,
    timestamp: new Date().toISOString(),
  });
});

export const deleteBanner = asyncHandler(async (req: AuthRequest, res: Response) => {
  const deleted = await bannerService.deleteBanner(req.params.id);

  if (!deleted) {
    throw new AppError(404, 'Banner not found');
  }

  res.json({
    success: true,
    message: 'Banner deleted successfully',
    timestamp: new Date().toISOString(),
  });
});
