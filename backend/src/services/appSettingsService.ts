import type { AppSettings } from '../types/index.ts';
import { readJsonFile, writeJsonFile, getConfigPath } from '../utils/filesystem.ts';

const SETTINGS_FILE = getConfigPath('app-settings.json');

export const getAppSettings = async (): Promise<AppSettings> => {
  return readJsonFile<AppSettings>(SETTINGS_FILE, {
    appName: 'MinianOrt',
    description: 'Plataforma web para la comunidad del Minian de Ort',
    primaryColor: '#eeb77c',
    darkModeEnabled: false,
    showCalendar: true,
    showNews: true,
    showReels: true,
    maxBanners: 5,
    updatedAt: new Date().toISOString(),
  });
};

export const updateAppSettings = async (settings: Partial<AppSettings>): Promise<AppSettings> => {
  const current = await getAppSettings();
  const updated: AppSettings = {
    ...current,
    ...settings,
    updatedAt: new Date().toISOString(),
  };
  await writeJsonFile(SETTINGS_FILE, updated);
  return updated;
};
