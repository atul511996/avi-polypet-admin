const { readJson, writeJson, updateJson } = require('./jsonStorage');
const {
  ADMIN_FILE,
  PRODUCTS_FILE,
  CATEGORIES_FILE,
  SETTINGS_FILE,
  ENQUIRIES_FILE,
} = require('./paths');
const defaults = require('./defaults');

const store = {
  readAdmin: () => readJson(ADMIN_FILE, defaults.defaultAdmin, defaults.validateAdmin),
  writeAdmin: (data) => writeJson(ADMIN_FILE, data, defaults.validateAdmin),
  readProducts: () => readJson(PRODUCTS_FILE, defaults.defaultProducts, defaults.validateProducts),
  writeProducts: (data) => writeJson(PRODUCTS_FILE, data, defaults.validateProducts),
  updateProducts: (updater) =>
    updateJson(PRODUCTS_FILE, defaults.defaultProducts, updater, defaults.validateProducts),
  readCategories: () =>
    readJson(CATEGORIES_FILE, defaults.defaultCategories, defaults.validateCategories),
  writeCategories: (data) => writeJson(CATEGORIES_FILE, data, defaults.validateCategories),
  updateCategories: (updater) =>
    updateJson(CATEGORIES_FILE, defaults.defaultCategories, updater, defaults.validateCategories),
  readSettings: () => readJson(SETTINGS_FILE, defaults.defaultSettings, defaults.validateSettings),
  writeSettings: (data) => writeJson(SETTINGS_FILE, data, defaults.validateSettings),
  updateSettings: (updater) =>
    updateJson(SETTINGS_FILE, defaults.defaultSettings, updater, defaults.validateSettings),
  readEnquiries: () =>
    readJson(ENQUIRIES_FILE, defaults.defaultEnquiries, defaults.validateEnquiries),
  updateEnquiries: (updater) =>
    updateJson(ENQUIRIES_FILE, defaults.defaultEnquiries, updater, defaults.validateEnquiries),
};

async function ensureDataFiles() {
  await store.readAdmin();
  await store.readProducts();
  await store.readCategories();
  await store.readSettings();
  await store.readEnquiries();
}

module.exports = {
  store,
  ensureDataFiles,
};
