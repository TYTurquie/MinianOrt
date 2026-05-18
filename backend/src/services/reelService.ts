import { randomUUID } from 'crypto';
import type { Reel } from '../types/index.ts';
import { readJsonFile, writeJsonFile, getDataPath } from '../utils/filesystem.ts';

const REELS_FILE = getDataPath('reels.json');

export const getReels = async (published = true): Promise<Reel[]> => {
  const reels = await readJsonFile<Reel[]>(REELS_FILE, []);
  if (published) {
    return reels.filter(r => r.published).sort((a, b) => a.order - b.order);
  }
  return reels.sort((a, b) => a.order - b.order);
};

export const getReelById = async (id: string): Promise<Reel | null> => {
  const reels = await readJsonFile<Reel[]>(REELS_FILE, []);
  return reels.find(r => r.id === id) || null;
};

export const getFeaturedReels = async (limit = 5): Promise<Reel[]> => {
  const reels = await getReels(true);
  return reels.filter(r => r.featured).slice(0, limit);
};

export const createReel = async (reelData: Omit<Reel, 'id' | 'createdAt' | 'updatedAt'>): Promise<Reel> => {
  const reels = await readJsonFile<Reel[]>(REELS_FILE, []);
  const now = new Date().toISOString();

  const reel: Reel = {
    ...reelData,
    id: randomUUID(),
    createdAt: now,
    updatedAt: now,
  };

  reels.push(reel);
  await writeJsonFile(REELS_FILE, reels);
  return reel;
};

export const updateReel = async (id: string, reelData: Partial<Reel>): Promise<Reel | null> => {
  const reels = await readJsonFile<Reel[]>(REELS_FILE, []);
  const index = reels.findIndex(r => r.id === id);

  if (index === -1) {
    return null;
  }

  const updated: Reel = {
    ...reels[index],
    ...reelData,
    id,
    updatedAt: new Date().toISOString(),
  };

  reels[index] = updated;
  await writeJsonFile(REELS_FILE, reels);
  return updated;
};

export const deleteReel = async (id: string): Promise<boolean> => {
  const reels = await readJsonFile<Reel[]>(REELS_FILE, []);
  const filteredReels = reels.filter(r => r.id !== id);

  if (filteredReels.length === reels.length) {
    return false;
  }

  await writeJsonFile(REELS_FILE, filteredReels);
  return true;
};
