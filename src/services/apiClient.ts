import axios, { AxiosInstance } from 'axios';
import type { 
  ApiResponse, 
  Banner, 
  News, 
  Reel, 
  CalendarEvent, 
  AppSettings,
  AuthResponse 
} from '@/types/index';

class ApiClient {
  private client: AxiosInstance;
  private token: string | null = null;

  constructor() {
    const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';
    
    this.client = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add token to requests if available
    this.client.interceptors.request.use((config) => {
      if (this.token) {
        config.headers.Authorization = `Bearer ${this.token}`;
      }
      return config;
    });

    // Load token from localStorage
    const savedToken = localStorage.getItem('auth_token');
    if (savedToken) {
      this.token = savedToken;
    }
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('auth_token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('auth_token');
  }

  // Auth endpoints
  async login(username: string, password: string): Promise<AuthResponse> {
    const res = await this.client.post<ApiResponse<AuthResponse>>('/auth/login', {
      username,
      password,
    });
    if (res.data.data) {
      this.setToken(res.data.data.token);
    }
    return res.data.data!;
  }

  async refreshToken(): Promise<string> {
    const res = await this.client.post<ApiResponse<{ token: string }>>('/auth/refresh');
    if (res.data.data) {
      this.setToken(res.data.data.token);
    }
    return res.data.data?.token!;
  }

  // Banners endpoints
  async getBanners(published = true): Promise<Banner[]> {
    const res = await this.client.get<ApiResponse<Banner[]>>('/banners', {
      params: { published },
    });
    return res.data.data || [];
  }

  async getBannerById(id: string): Promise<Banner> {
    const res = await this.client.get<ApiResponse<Banner>>(`/banners/${id}`);
    return res.data.data!;
  }

  async createBanner(banner: Omit<Banner, 'id' | 'createdAt' | 'updatedAt'>): Promise<Banner> {
    const res = await this.client.post<ApiResponse<Banner>>('/banners', banner);
    return res.data.data!;
  }

  async updateBanner(id: string, banner: Partial<Banner>): Promise<Banner> {
    const res = await this.client.put<ApiResponse<Banner>>(`/banners/${id}`, banner);
    return res.data.data!;
  }

  async deleteBanner(id: string): Promise<void> {
    await this.client.delete(`/banners/${id}`);
  }

  // News endpoints
  async getNews(published = true): Promise<News[]> {
    const res = await this.client.get<ApiResponse<News[]>>('/news', {
      params: { published },
    });
    return res.data.data || [];
  }

  async getFeaturedNews(limit = 5): Promise<News[]> {
    const res = await this.client.get<ApiResponse<News[]>>('/news/featured', {
      params: { limit },
    });
    return res.data.data || [];
  }

  async getNewsById(id: string): Promise<News> {
    const res = await this.client.get<ApiResponse<News>>(`/news/${id}`);
    return res.data.data!;
  }

  async createNews(news: Omit<News, 'id' | 'createdAt' | 'updatedAt'>): Promise<News> {
    const res = await this.client.post<ApiResponse<News>>('/news', news);
    return res.data.data!;
  }

  async updateNews(id: string, news: Partial<News>): Promise<News> {
    const res = await this.client.put<ApiResponse<News>>(`/news/${id}`, news);
    return res.data.data!;
  }

  async deleteNews(id: string): Promise<void> {
    await this.client.delete(`/news/${id}`);
  }

  // Reels endpoints
  async getReels(published = true): Promise<Reel[]> {
    const res = await this.client.get<ApiResponse<Reel[]>>('/reels', {
      params: { published },
    });
    return res.data.data || [];
  }

  async getFeaturedReels(limit = 5): Promise<Reel[]> {
    const res = await this.client.get<ApiResponse<Reel[]>>('/reels/featured', {
      params: { limit },
    });
    return res.data.data || [];
  }

  async getReelById(id: string): Promise<Reel> {
    const res = await this.client.get<ApiResponse<Reel>>(`/reels/${id}`);
    return res.data.data!;
  }

  async createReel(reel: Omit<Reel, 'id' | 'createdAt' | 'updatedAt'>): Promise<Reel> {
    const res = await this.client.post<ApiResponse<Reel>>('/reels', reel);
    return res.data.data!;
  }

  async updateReel(id: string, reel: Partial<Reel>): Promise<Reel> {
    const res = await this.client.put<ApiResponse<Reel>>(`/reels/${id}`, reel);
    return res.data.data!;
  }

  async deleteReel(id: string): Promise<void> {
    await this.client.delete(`/reels/${id}`);
  }

  // Config endpoints
  async getCalendarEvents(refresh = false): Promise<CalendarEvent[]> {
    const res = await this.client.get<ApiResponse<CalendarEvent[]>>('/config/hebcal/cached', {
      params: { refresh },
    });
    return res.data.data || [];
  }

  async getAppSettings(): Promise<AppSettings> {
    const res = await this.client.get<ApiResponse<AppSettings>>('/config/settings');
    return res.data.data!;
  }
}

export const apiClient = new ApiClient();
export default apiClient;
