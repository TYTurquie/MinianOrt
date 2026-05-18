// Auth types
export interface Admin {
  id: string;
  username: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  admin: Admin;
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

// News types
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

// Reel types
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

// Calendar types
export interface CalendarEvent {
  title: string;
  date: string;
  hebrew?: string;
  category?: string;
  categoryDesc?: string;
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
  message?: string;
  timestamp: string;
}

// Component prop types
export interface HeroSectionProps {
  banners: Banner[];
  onBannerClick?: (banner: Banner) => void;
}

export interface NewsGridProps {
  news: News[];
  featured?: boolean;
  limit?: number;
}

export interface CalendarProps {
  events: CalendarEvent[];
  month?: number;
  year?: number;
}

export interface ReelGridProps {
  reels: Reel[];
  featured?: boolean;
  limit?: number;
}
