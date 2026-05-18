import { z } from 'zod';

// Admin login validator
export const AdminLoginSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

// Banner validator
export const BannerSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  imageUrl: z.string().url('Invalid image URL'),
  thumbnailUrl: z.string().url('Invalid thumbnail URL').optional(),
  link: z.string().url('Invalid link URL').optional(),
  order: z.number().int().min(0),
  active: z.boolean().default(true),
});

// News validator
export const NewsSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(10, 'Content must be at least 10 characters'),
  featured: z.boolean().default(false),
  imageUrl: z.string().url('Invalid image URL').optional(),
  author: z.string().optional(),
  tags: z.array(z.string()).optional(),
  published: z.boolean().default(false),
});

// Reel validator
export const ReelSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  videoUrl: z.string().url('Invalid video URL'),
  thumbnailUrl: z.string().url('Invalid thumbnail URL').optional(),
  type: z.enum(['youtube', 'embedded', 'uploaded']),
  featured: z.boolean().default(false),
  order: z.number().int().min(0),
  published: z.boolean().default(false),
});

// Hebcal config validator
export const HebcalConfigSchema = z.object({
  year: z.number().int().min(1900).max(2100),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  timezone: z.string().default('UTC'),
  showMajor: z.boolean().default(true),
  showMinor: z.boolean().default(true),
  showModern: z.boolean().default(true),
  showZmanim: z.boolean().default(true),
  showOther: z.boolean().default(false),
  language: z.enum(['en', 'he']).default('en'),
});

// App settings validator
export const AppSettingsSchema = z.object({
  appName: z.string().min(1),
  description: z.string().min(1),
  primaryColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  darkModeEnabled: z.boolean().default(false),
  showCalendar: z.boolean().default(true),
  showNews: z.boolean().default(true),
  showReels: z.boolean().default(true),
  maxBanners: z.number().int().min(1).default(5),
});

export type AdminLoginInput = z.infer<typeof AdminLoginSchema>;
export type BannerInput = z.infer<typeof BannerSchema>;
export type NewsInput = z.infer<typeof NewsSchema>;
export type ReelInput = z.infer<typeof ReelSchema>;
export type HebcalConfigInput = z.infer<typeof HebcalConfigSchema>;
export type AppSettingsInput = z.infer<typeof AppSettingsSchema>;
