const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const dataFilePath = path.resolve(__dirname, '../../data/store.json');
const defaultData = {
  admins: [],
  banners: [],
  news: [],
  videos: [],
  hebcalConfig: null
};

const ensureDataFile = () => {
  const dir = path.dirname(dataFilePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  if (!fs.existsSync(dataFilePath)) {
    fs.writeFileSync(dataFilePath, JSON.stringify(defaultData, null, 2), 'utf-8');
  }
};

const loadStore = () => {
  ensureDataFile();
  const file = fs.readFileSync(dataFilePath, 'utf-8');
  try {
    return JSON.parse(file);
  } catch (error) {
    fs.writeFileSync(dataFilePath, JSON.stringify(defaultData, null, 2), 'utf-8');
    return { ...defaultData };
  }
};

const saveStore = (store) => {
  ensureDataFile();
  fs.writeFileSync(dataFilePath, JSON.stringify(store, null, 2), 'utf-8');
  return store;
};

const ensureDefaultAdmin = () => {
  const store = loadStore();

  if (!Array.isArray(store.admins)) {
    store.admins = [];
  }

  if (store.admins.length === 0) {
    const now = new Date().toISOString();
    store.admins.push({
      id: uuidv4(),
      email: 'admin@minianort.com',
      password: bcrypt.hashSync('Admin@123456', 10),
      fullName: 'Admin Minian Ort',
      isActive: true,
      createdAt: now,
      updatedAt: now
    });
    saveStore(store);
  }
};

const getAll = (key) => {
  const store = loadStore();
  return Array.isArray(store[key]) ? store[key] : [];
};

const findById = (key, id) => {
  return getAll(key).find((item) => item.id === id) || null;
};

const findOne = (key, predicate) => {
  return getAll(key).find(predicate) || null;
};

const createItem = (key, values) => {
  const store = loadStore();
  const now = new Date().toISOString();
  const item = {
    id: uuidv4(),
    ...values,
    createdAt: now,
    updatedAt: now
  };

  if (!Array.isArray(store[key])) {
    store[key] = [];
  }

  store[key].push(item);
  saveStore(store);
  return item;
};

const updateItem = (key, id, values) => {
  const store = loadStore();
  const items = Array.isArray(store[key]) ? store[key] : [];
  const item = items.find((entry) => entry.id === id);

  if (!item) {
    return null;
  }

  Object.assign(item, values, {
    updatedAt: new Date().toISOString()
  });

  saveStore(store);
  return item;
};

const deleteItem = (key, id) => {
  const store = loadStore();
  const items = Array.isArray(store[key]) ? store[key] : [];
  const index = items.findIndex((entry) => entry.id === id);

  if (index === -1) {
    return false;
  }

  items.splice(index, 1);
  store[key] = items;
  saveStore(store);
  return true;
};

const getHebcalConfig = () => {
  const store = loadStore();

  if (!store.hebcalConfig) {
    const now = new Date().toISOString();
    store.hebcalConfig = {
      id: uuidv4(),
      year: new Date().getFullYear(),
      geonameid: '3435910',
      showMajor: true,
      showMinor: true,
      showModern: false,
      showZmanim: true,
      daysInAdvance: 10,
      cachedData: null,
      lastUpdated: null,
      createdAt: now,
      updatedAt: now
    };
    saveStore(store);
  }

  return store.hebcalConfig;
};

const saveHebcalConfig = (config) => {
  const store = loadStore();
  store.hebcalConfig = {
    ...store.hebcalConfig,
    ...config,
    updatedAt: new Date().toISOString()
  };
  saveStore(store);
  return store.hebcalConfig;
};

ensureDefaultAdmin();

module.exports = {
  getAll,
  findById,
  findOne,
  createItem,
  updateItem,
  deleteItem,
  getHebcalConfig,
  saveHebcalConfig
};
