import axios from 'axios';
import type { HebcalConfig, HebcalEvent } from '../types/index.ts';
import { readJsonFile, writeJsonFile, getCachePath, getConfigPath } from '../utils/filesystem.ts';

const HEBCAL_API_URL = process.env.HEBCAL_API_URL || 'https://www.hebcal.com/hebcal';
const HEBCAL_CACHE_TTL = parseInt(process.env.HEBCAL_CACHE_TTL || '86400');
const CACHE_FILE = getCachePath('hebcal-events.json');
const CONFIG_FILE = getConfigPath('hebcal-config.json');

export const getHebcalConfig = async (): Promise<HebcalConfig> => {
  try {
    return await readJsonFile<HebcalConfig>(CONFIG_FILE, {
      year: new Date().getFullYear(),
      latitude: 32.0853,
      longitude: 34.7818,
      timezone: 'Asia/Jerusalem',
      showMajor: true,
      showMinor: true,
      showModern: true,
      showZmanim: true,
      showOther: false,
      language: 'en',
    });
  } catch (error) {
    console.error('Failed to load Hebcal config:', error);
    return {
      year: new Date().getFullYear(),
      latitude: 32.0853,
      longitude: 34.7818,
      timezone: 'Asia/Jerusalem',
      showMajor: true,
      showMinor: true,
      showModern: true,
      showZmanim: true,
      showOther: false,
      language: 'en',
    };
  }
};

export const updateHebcalConfig = async (config: Partial<HebcalConfig>): Promise<HebcalConfig> => {
  const current = await getHebcalConfig();
  const updated = { ...current, ...config };
  await writeJsonFile(CONFIG_FILE, updated);
  return updated;
};

export const fetchHebcalEvents = async (forceRefresh = false): Promise<HebcalEvent[]> => {
  // Check cache
  if (!forceRefresh) {
    const cached = await readJsonFile<{ data: HebcalEvent[]; timestamp: number }>(CACHE_FILE);
    if (cached.data && cached.timestamp) {
      const age = Date.now() - cached.timestamp;
      if (age < HEBCAL_CACHE_TTL * 1000) {
        return cached.data;
      }
    }
  }

  // Fetch from API
  try {
    const config = await getHebcalConfig();
    const params = new URLSearchParams({
      v: '1',
      cfg: 'json',
      year: config.year.toString(),
      yt: 'G',
      i: 'off',
      maj: config.showMajor ? 'on' : 'off',
      min: config.showMinor ? 'on' : 'off',
      nx: 'on',
      mf: 'on',
      o: config.showOther ? 'on' : 'off',
      s: config.showZmanim ? 'on' : 'off',
      mm: '0',
      lg: config.language,
      d: 'on',
      c: 'on',
      geo: 'geoname',
      geonameid: '3435910',
      b: '10',
      M: 'off',
      m: '40',
      ue: 'off',
    });

    const response = await axios.get(`${HEBCAL_API_URL}?${params.toString()}`);
    const events = response.data.events || [];

    // Cache the results
    await writeJsonFile(CACHE_FILE, {
      data: events,
      timestamp: Date.now(),
    });

    return events;
  } catch (error) {
    console.error('Failed to fetch Hebcal events:', error);
    throw new Error('Failed to fetch Hebcal events');
  }
};

export const getCachedEvents = async (): Promise<HebcalEvent[]> => {
  const cached = await readJsonFile<{ data: HebcalEvent[]; timestamp: number }>(CACHE_FILE);
  return cached.data || [];
};
