const path = require('path');

const ROOT = path.join(__dirname, '..');

module.exports = {
  ROOT,
  CONFIG_DIR: path.join(ROOT, 'config'),
  DATA_DIR: path.join(ROOT, 'data'),
  UPLOADS_DIR: path.join(ROOT, 'uploads'),
  PRODUCTS_UPLOAD_DIR: path.join(ROOT, 'uploads', 'products'),
  ADMIN_FILE: path.join(ROOT, 'config', 'admin.json'),
  PRODUCTS_FILE: path.join(ROOT, 'data', 'products.json'),
  CATEGORIES_FILE: path.join(ROOT, 'data', 'categories.json'),
  SETTINGS_FILE: path.join(ROOT, 'data', 'settings.json'),
  ENQUIRIES_FILE: path.join(ROOT, 'data', 'enquiries.json'),
};
