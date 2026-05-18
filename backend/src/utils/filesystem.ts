import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STORAGE_PATH = process.env.STORAGE_PATH || path.join(__dirname, '../../storage');

export const ensureDir = async (dirPath: string): Promise<void> => {
  try {
    await fs.mkdir(dirPath, { recursive: true });
  } catch (error) {
    console.error(`Failed to create directory: ${dirPath}`, error);
    throw error;
  }
};

export const readJsonFile = async <T>(filePath: string, defaultValue: T = {} as T): Promise<T> => {
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data) as T;
  } catch (error: any) {
    if (error.code === 'ENOENT') {
      return defaultValue;
    }
    console.error(`Failed to read JSON file: ${filePath}`, error);
    throw error;
  }
};

export const writeJsonFile = async <T>(filePath: string, data: T): Promise<void> => {
  try {
    const dir = path.dirname(filePath);
    await ensureDir(dir);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error(`Failed to write JSON file: ${filePath}`, error);
    throw error;
  }
};

export const getStoragePath = (subPath: string): string => {
  return path.join(STORAGE_PATH, subPath);
};

export const getDataPath = (fileName: string): string => {
  return getStoragePath(`data/${fileName}`);
};

export const getUploadPath = (subPath: string): string => {
  return getStoragePath(`uploads/${subPath}`);
};

export const getCachePath = (fileName: string): string => {
  return getStoragePath(`cache/${fileName}`);
};

export const getConfigPath = (fileName: string): string => {
  return getStoragePath(`config/${fileName}`);
};

export const deleteFile = async (filePath: string): Promise<void> => {
  try {
    await fs.unlink(filePath);
  } catch (error: any) {
    if (error.code !== 'ENOENT') {
      console.error(`Failed to delete file: ${filePath}`, error);
      throw error;
    }
  }
};
