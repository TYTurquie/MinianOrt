import type { Response } from 'express';
import { HebcalConfigSchema } from '../validators/index.ts';
import * as hebcalService from '../services/hebcalService.ts';
import * as appSettingsService from '../services/appSettingsService.ts';
import { AppError, asyncHandler } from '../utils/errors.ts';
import type { AuthRequest } from '../middleware/auth.ts';

export const getConfig = asyncHandler(async (req: AuthRequest, res: Response) => {
  const config = await hebcalService.getHebcalConfig();

  res.json({
    success: true,
    data: config,
    timestamp: new Date().toISOString(),
  });
});

export const updateConfig = asyncHandler(async (req: AuthRequest, res: Response) => {
  const body = HebcalConfigSchema.partial().parse(req.body);
  const config = await hebcalService.updateHebcalConfig(body);

  res.json({
    success: true,
    data: config,
    timestamp: new Date().toISOString(),
  });
});

export const getEvents = asyncHandler(async (req: AuthRequest, res: Response) => {
  const forceRefresh = req.query.refresh === 'true';
  const events = await hebcalService.fetchHebcalEvents(forceRefresh);

  res.json({
    success: true,
    data: events,
    timestamp: new Date().toISOString(),
  });
});

export const getCachedEvents = asyncHandler(async (req: AuthRequest, res: Response) => {
  const events = await hebcalService.getCachedEvents();

  res.json({
    success: true,
    data: events,
    timestamp: new Date().toISOString(),
  });
});

export const getAppSettings = asyncHandler(async (req: AuthRequest, res: Response) => {
  const settings = await appSettingsService.getAppSettings();

  res.json({
    success: true,
    data: settings,
    timestamp: new Date().toISOString(),
  });
});

export const updateAppSettings = asyncHandler(async (req: AuthRequest, res: Response) => {
  const body = req.body;
  const settings = await appSettingsService.updateAppSettings(body);

  res.json({
    success: true,
    data: settings,
    timestamp: new Date().toISOString(),
  });
});
