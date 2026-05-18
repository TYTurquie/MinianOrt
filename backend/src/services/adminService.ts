import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'crypto';
import type { Admin } from '../types/index.ts';
import { readJsonFile, writeJsonFile, getDataPath } from '../utils/filesystem.ts';

const ADMINS_FILE = getDataPath('admins.json');

export const getAdminByUsername = async (username: string): Promise<Admin | null> => {
  const admins = await readJsonFile<Admin[]>(ADMINS_FILE, []);
  return admins.find(admin => admin.username === username) || null;
};

export const getAdminById = async (id: string): Promise<Admin | null> => {
  const admins = await readJsonFile<Admin[]>(ADMINS_FILE, []);
  return admins.find(admin => admin.id === id) || null;
};

export const verifyPassword = async (
  password: string,
  passwordHash: string
): Promise<boolean> => {
  return bcrypt.compare(password, passwordHash);
};

export const createAdmin = async (
  username: string,
  password: string,
  email: string
): Promise<Admin> => {
  const existingAdmin = await getAdminByUsername(username);
  if (existingAdmin) {
    throw new Error('Admin already exists');
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const admin: Admin = {
    id: uuidv4(),
    username,
    passwordHash,
    email,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const admins = await readJsonFile<Admin[]>(ADMINS_FILE, []);
  admins.push(admin);
  await writeJsonFile(ADMINS_FILE, admins);

  return admin;
};
