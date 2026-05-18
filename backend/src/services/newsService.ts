import { randomUUID } from 'crypto';
import type { News } from '../types/index.ts';
import { readJsonFile, writeJsonFile, getDataPath } from '../utils/filesystem.ts';

const NEWS_FILE = getDataPath('news.json');

export const getAllNews = async (published = true): Promise<News[]> => {
  const news = await readJsonFile<News[]>(NEWS_FILE, []);
  if (published) {
    return news.filter(n => n.published).sort((a, b) => 
      new Date(b.publishedAt || b.createdAt).getTime() - new Date(a.publishedAt || a.createdAt).getTime()
    );
  }
  return news.sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
};

export const getNewsById = async (id: string): Promise<News | null> => {
  const news = await readJsonFile<News[]>(NEWS_FILE, []);
  return news.find(n => n.id === id) || null;
};

export const getFeaturedNews = async (limit = 5): Promise<News[]> => {
  const news = await getAllNews(true);
  return news.filter(n => n.featured).slice(0, limit);
};

export const createNews = async (newsData: Omit<News, 'id' | 'createdAt' | 'updatedAt'>): Promise<News> => {
  const news = await readJsonFile<News[]>(NEWS_FILE, []);
  const now = new Date().toISOString();

  const newsItem: News = {
    ...newsData,
    id: randomUUID(),
    createdAt: now,
    updatedAt: now,
  };

  news.push(newsItem);
  await writeJsonFile(NEWS_FILE, news);
  return newsItem;
};

export const updateNews = async (id: string, newsData: Partial<News>): Promise<News | null> => {
  const news = await readJsonFile<News[]>(NEWS_FILE, []);
  const index = news.findIndex(n => n.id === id);

  if (index === -1) {
    return null;
  }

  const updated: News = {
    ...news[index],
    ...newsData,
    id,
    updatedAt: new Date().toISOString(),
  };

  news[index] = updated;
  await writeJsonFile(NEWS_FILE, news);
  return updated;
};

export const deleteNews = async (id: string): Promise<boolean> => {
  const news = await readJsonFile<News[]>(NEWS_FILE, []);
  const filteredNews = news.filter(n => n.id !== id);

  if (filteredNews.length === news.length) {
    return false;
  }

  await writeJsonFile(NEWS_FILE, filteredNews);
  return true;
};
