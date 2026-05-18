import type { Response } from 'express';
import { NewsSchema } from '../validators/index.ts';
import * as newsService from '../services/newsService.ts';
import { AppError, asyncHandler } from '../utils/errors.ts';
import type { AuthRequest } from '../middleware/auth.ts';

export const getAllNews = asyncHandler(async (req: AuthRequest, res: Response) => {
  const published = req.query.published !== 'false';
  const news = await newsService.getAllNews(published);

  res.json({
    success: true,
    data: news,
    timestamp: new Date().toISOString(),
  });
});

export const getNewsById = asyncHandler(async (req: AuthRequest, res: Response) => {
  const newsItem = await newsService.getNewsById(req.params.id);

  if (!newsItem) {
    throw new AppError(404, 'News not found');
  }

  res.json({
    success: true,
    data: newsItem,
    timestamp: new Date().toISOString(),
  });
});

export const getFeaturedNews = asyncHandler(async (req: AuthRequest, res: Response) => {
  const limit = req.query.limit ? parseInt(req.query.limit as string) : 5;
  const news = await newsService.getFeaturedNews(limit);

  res.json({
    success: true,
    data: news,
    timestamp: new Date().toISOString(),
  });
});

export const createNews = asyncHandler(async (req: AuthRequest, res: Response) => {
  const body = NewsSchema.parse(req.body);
  const newsItem = await newsService.createNews(body);

  res.status(201).json({
    success: true,
    data: newsItem,
    timestamp: new Date().toISOString(),
  });
});

export const updateNews = asyncHandler(async (req: AuthRequest, res: Response) => {
  const body = NewsSchema.partial().parse(req.body);
  const newsItem = await newsService.updateNews(req.params.id, body);

  if (!newsItem) {
    throw new AppError(404, 'News not found');
  }

  res.json({
    success: true,
    data: newsItem,
    timestamp: new Date().toISOString(),
  });
});

export const deleteNews = asyncHandler(async (req: AuthRequest, res: Response) => {
  const deleted = await newsService.deleteNews(req.params.id);

  if (!deleted) {
    throw new AppError(404, 'News not found');
  }

  res.json({
    success: true,
    message: 'News deleted successfully',
    timestamp: new Date().toISOString(),
  });
});
