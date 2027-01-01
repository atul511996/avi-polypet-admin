require('dotenv').config();

const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const { ensureDataFiles, store } = require('./utils/store');
const { PRODUCTS_UPLOAD_DIR, UPLOADS_DIR } = require('./utils/paths');
const { notFound, errorHandler } = require('./middleware/error.middleware');
const authRoutes = require('./routes/auth.routes');
const productRoutes = require('./routes/product.routes');
const settingsRoutes = require('./routes/settings.routes');
const categoryRoutes = require('./routes/category.routes');
const enquiryRoutes = require('./routes/enquiry.routes');
const adminRoutes = require('./routes/admin.routes');
const { sitemap, robots } = require('./controllers/seo.controller');

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is required. Copy backend/.env.example to backend/.env and set a strong secret.');
  process.exit(1);
}

const app = express();
const PORT = Number(process.env.PORT || 5050);
const allowedOrigins = (process.env.FRONTEND_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

function requestHost(req) {
  const forwarded = req.headers['x-forwarded-host'];
  const hostHeader = Array.isArray(forwarded) ? forwarded[0] : forwarded || req.headers.host || '';
  return String(hostHeader).split(',')[0].trim();
}

function isAllowedOrigin(origin, req) {
  if (!origin) return true;
  if (allowedOrigins.includes(origin)) return true;
  try {
    return new URL(origin).host === requestHost(req);
  } catch {
    return false;
  }
}

app.set('trust proxy', 1);
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: false,
  })
);
app.use((req, res, next) => {
  cors({
    origin(origin, callback) {
      callback(null, isAllowedOrigin(origin, req));
    },
    credentials: true,
  })(req, res, next);
});
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

fs.mkdirSync(PRODUCTS_UPLOAD_DIR, { recursive: true });
app.use('/uploads', express.static(UPLOADS_DIR, { fallthrough: false, index: false }));

app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'AVI Polypet API is running' });
});
app.get('/sitemap.xml', sitemap);
app.get('/robots.txt', robots);

app.use('/api/admin', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/enquiries', enquiryRoutes);

const frontendDist = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get('/{*splat}', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) return next();
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
}

app.use(notFound);
app.use(errorHandler);

async function start() {
  await ensureDataFiles();
  let admin = await store.readAdmin();
  if (!admin.passwordHash && process.env.ADMIN_PASSWORD) {
    const username = process.env.ADMIN_USERNAME || admin.username || 'Alok';
    const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
    admin = await store.writeAdmin({ username, passwordHash });
    console.log(`Admin credentials initialised for username "${username}".`);
  }
  if (!admin.passwordHash) {
    console.warn('Admin password hash is missing. Run: npm run setup-admin');
  }
  app.listen(PORT, () => {
    console.log(`AVI Polypet API listening on http://localhost:${PORT}`);
  });
}

start().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
