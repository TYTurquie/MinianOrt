import { create } from 'zustand';
import type { Admin, AppSettings, CalendarEvent, Banner, News, Reel } from '@/types/index';
import apiClient from '@/services/apiClient';

interface AuthStore {
  isAuthenticated: boolean;
  admin: Admin | null;
  loading: boolean;
  error: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  checkAuth: () => void;
}

interface AppStore {
  settings: AppSettings | null;
  darkMode: boolean;
  loading: boolean;
  loadSettings: () => Promise<void>;
  toggleDarkMode: () => void;
}

interface ContentStore {
  banners: Banner[];
  news: News[];
  reels: Reel[];
  calendarEvents: CalendarEvent[];
  loading: boolean;
  error: string | null;
  loadBanners: () => Promise<void>;
  loadNews: () => Promise<void>;
  loadReels: () => Promise<void>;
  loadCalendarEvents: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => {
  // Check if token exists on init
  const token = localStorage.getItem('auth_token');
  
  return {
    isAuthenticated: !!token,
    admin: null,
    loading: false,
    error: null,

    login: async (username, password) => {
      set({ loading: true, error: null });
      try {
        const result = await apiClient.login(username, password);
        set({
          isAuthenticated: true,
          admin: result.admin,
          loading: false,
        });
      } catch (error: any) {
        set({
          error: error.message || 'Login failed',
          loading: false,
        });
        throw error;
      }
    },

    logout: () => {
      apiClient.clearToken();
      set({
        isAuthenticated: false,
        admin: null,
      });
    },

    checkAuth: () => {
      const token = localStorage.getItem('auth_token');
      set({ isAuthenticated: !!token });
    },
  };
});

export const useAppStore = create<AppStore>((set) => {
  const darkMode = localStorage.getItem('dark-mode') === 'true';
  
  return {
    settings: null,
    darkMode,
    loading: false,

    loadSettings: async () => {
      set({ loading: true });
      try {
        const settings = await apiClient.getAppSettings();
        set({ settings, loading: false });
      } catch (error) {
        console.error('Failed to load settings:', error);
        set({ loading: false });
      }
    },

    toggleDarkMode: () => {
      set((state) => {
        const newDarkMode = !state.darkMode;
        localStorage.setItem('dark-mode', String(newDarkMode));
        if (newDarkMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        return { darkMode: newDarkMode };
      });
    },
  };
});

export const useContentStore = create<ContentStore>((set) => ({
  banners: [],
  news: [],
  reels: [],
  calendarEvents: [],
  loading: false,
  error: null,

  loadBanners: async () => {
    set({ loading: true, error: null });
    try {
      const banners = await apiClient.getBanners();
      set({ banners, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  loadNews: async () => {
    set({ loading: true, error: null });
    try {
      const news = await apiClient.getNews();
      set({ news, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  loadReels: async () => {
    set({ loading: true, error: null });
    try {
      const reels = await apiClient.getReels();
      set({ reels, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  loadCalendarEvents: async () => {
    set({ loading: true, error: null });
    try {
      const calendarEvents = await apiClient.getCalendarEvents();
      set({ calendarEvents, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },
}));
