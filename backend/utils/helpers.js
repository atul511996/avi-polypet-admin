const path = require('path');
const { PRODUCTS_UPLOAD_DIR } = require('./paths');

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function uniqueSlug(base, existing, currentId) {
  const root = slugify(base) || 'product';
  let slug = root;
  let counter = 2;
  const taken = new Set(
    existing.filter((item) => item.id !== currentId).map((item) => item.slug)
  );
  while (taken.has(slug)) {
    slug = `${root}-${counter}`;
    counter += 1;
  }
  return slug;
}

function nextId(items, prefix) {
  const numbers = items
    .map((item) => String(item.id || ''))
    .filter((id) => id.startsWith(prefix))
    .map((id) => Number(id.replace(prefix, '')))
    .filter((num) => Number.isFinite(num));
  const next = (numbers.length ? Math.max(...numbers) : 0) + 1;
  return `${prefix}${String(next).padStart(3, '0')}`;
}

function sanitizeText(value, max = 500) {
  return String(value ?? '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, max);
}

function toNumber(value, fallback = 0) {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

function parseSpecifications(input) {
  if (!input) return {};
  if (typeof input === 'object' && !Array.isArray(input)) {
    const result = {};
    Object.entries(input).forEach(([key, value]) => {
      const cleanKey = sanitizeText(key, 40);
      if (cleanKey) result[cleanKey] = sanitizeText(value, 120);
    });
    return result;
  }
  if (typeof input === 'string') {
    try {
      return parseSpecifications(JSON.parse(input));
    } catch {
      return {};
    }
  }
  return {};
}

function isSafeImageName(filename) {
  return /^[a-zA-Z0-9._-]+$/.test(filename) && !filename.includes('..');
}

function resolveProductImage(filename) {
  if (!isSafeImageName(filename)) {
    const error = new Error('Invalid image identifier');
    error.status = 400;
    throw error;
  }
  const resolved = path.resolve(PRODUCTS_UPLOAD_DIR, filename);
  if (!resolved.startsWith(path.resolve(PRODUCTS_UPLOAD_DIR))) {
    const error = new Error('Invalid image path');
    error.status = 400;
    throw error;
  }
  return resolved;
}

function imagePublicPath(filename) {
  return `/uploads/products/${filename}`;
}

function filenameFromPublicPath(imagePath) {
  return path.basename(String(imagePath || ''));
}

function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

module.exports = {
  slugify,
  uniqueSlug,
  nextId,
  sanitizeText,
  toNumber,
  parseSpecifications,
  isSafeImageName,
  resolveProductImage,
  imagePublicPath,
  filenameFromPublicPath,
  httpError,
};
