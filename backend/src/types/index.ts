// Admin types
export interface Admin {
  id: string;
  username: string;
  passwordHash: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

// Banner types
export interface Banner {
  id: string;
  title: string;
  description?: string;
  imageUrl: string;
  thumbnailUrl?: string;
  link?: string;
  order: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

// News/Content types
export interface News {
  id: string;
  title: string;
  content: string;
  featured: boolean;
  imageUrl?: string;
  author?: string;
  tags?: string[];
  published: boolean;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

// Reels/Video types
export interface Reel {
  id: string;
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  type: 'youtube' | 'embedded' | 'uploaded';
  featured: boolean;
  order: number;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

// Hebcal event types
export interface HebcalEvent {
  title: string;
  date: string;
  hebrew?: string;
  category?: string;
  categoryDesc?: string;
}

// Hebcal config types
export interface HebcalConfig {
  year: number;
  latitude: number;
  longitude: number;
  timezone: string;
  showMajor: boolean;
  showMinor: boolean;
  showModern: boolean;
  showZmanim: boolean;
  showOther: boolean;
  language: 'en' | 'he';
  cacheValidUntil?: string;
  events?: HebcalEvent[];
}

// App settings types
export interface AppSettings {
  appName: string;
  description: string;
  logo?: string;
  primaryColor: string;
  darkModeEnabled: boolean;
  showCalendar: boolean;
  showNews: boolean;
  showReels: boolean;
  maxBanners: number;
  updatedAt: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}

// JWT Payload types
export interface JwtPayload {
  adminId: string;
  username: string;
  iat: number;
  exp: number;
}

// File upload types
export interface UploadedFile {
  filename: string;
  path: string;
  size: number;
  mimetype: string;
}
