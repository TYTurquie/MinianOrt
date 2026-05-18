import { randomUUID } from 'crypto';
import type { Banner } from '../types/index.ts';
import { readJsonFile, writeJsonFile, getDataPath } from '../utils/filesystem.ts';

const BANNERS_FILE = getDataPath('banners.json');

export const getBanners = async (published = true): Promise<Banner[]> => {
  const banners = await readJsonFile<Banner[]>(BANNERS_FILE, []);
  if (published) {
    return banners.filter(b => b.active).sort((a, b) => a.order - b.order);
  }
  return banners.sort((a, b) => a.order - b.order);
};

export const getBannerById = async (id: string): Promise<Banner | null> => {
  const banners = await readJsonFile<Banner[]>(BANNERS_FILE, []);
  return banners.find(b => b.id === id) || null;
};

export const createBanner = async (bannerData: Omit<Banner, 'id' | 'createdAt' | 'updatedAt'>): Promise<Banner> => {
  const banners = await readJsonFile<Banner[]>(BANNERS_FILE, []);
  const now = new Date().toISOString();
  
  const banner: Banner = {
    ...bannerData,
    id: randomUUID(),
    createdAt: now,
    updatedAt: now,
  };

  banners.push(banner);
  await writeJsonFile(BANNERS_FILE, banners);
  return banner;
};

export const updateBanner = async (id: string, bannerData: Partial<Banner>): Promise<Banner | null> => {
  const banners = await readJsonFile<Banner[]>(BANNERS_FILE, []);
  const index = banners.findIndex(b => b.id === id);

  if (index === -1) {
    return null;
  }

  const updated: Banner = {
    ...banners[index],
    ...bannerData,
    id,
    updatedAt: new Date().toISOString(),
  };

  banners[index] = updated;
  await writeJsonFile(BANNERS_FILE, banners);
  return updated;
};

export const deleteBanner = async (id: string): Promise<boolean> => {
  const banners = await readJsonFile<Banner[]>(BANNERS_FILE, []);
  const filteredBanners = banners.filter(b => b.id !== id);

  if (filteredBanners.length === banners.length) {
    return false;
  }

  await writeJsonFile(BANNERS_FILE, filteredBanners);
  return true;
};
