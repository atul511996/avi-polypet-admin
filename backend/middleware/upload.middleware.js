const crypto = require('crypto');
const path = require('path');
const multer = require('multer');
const { PRODUCTS_UPLOAD_DIR } = require('../utils/paths');

const ALLOWED_MIME = new Set(['image/jpeg', 'image/png', 'image/webp']);
const ALLOWED_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp']);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, PRODUCTS_UPLOAD_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const safeExt = ALLOWED_EXT.has(ext) ? ext : '.jpg';
    const unique = `${Date.now()}-${crypto.randomBytes(8).toString('hex')}${safeExt}`;
    cb(null, unique);
  },
});

function fileFilter(_req, file, cb) {
  const ext = path.extname(file.originalname || '').toLowerCase();
  if (!ALLOWED_MIME.has(file.mimetype) || !ALLOWED_EXT.has(ext)) {
    const error = new Error('Only JPG, JPEG, PNG, and WEBP images are allowed');
    error.status = 400;
    return cb(error);
  }
  return cb(null, true);
}

const maxSizeMb = Number(process.env.MAX_IMAGE_SIZE_MB || 5);
const maxFiles = Number(process.env.MAX_IMAGES_PER_PRODUCT || 8);

const uploadProductImages = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: maxSizeMb * 1024 * 1024,
    files: maxFiles,
  },
}).array('images', maxFiles);

function handleUpload(req, res, next) {
  uploadProductImages(req, res, (error) => {
    if (!error) return next();
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: `Each image must be ${maxSizeMb}MB or smaller`,
      });
    }
    if (error.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({
        success: false,
        message: `You can upload up to ${maxFiles} images at a time`,
      });
    }
    return res.status(error.status || 400).json({
      success: false,
      message: error.message || 'Image upload failed',
    });
  });
}

module.exports = {
  handleUpload,
};
