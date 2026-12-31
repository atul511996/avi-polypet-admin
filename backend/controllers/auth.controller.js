const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { store } = require('../utils/store');
const { sanitizeText, httpError } = require('../utils/helpers');
const asyncHandler = require('../utils/asyncHandler');

function cookieOptions(req) {
  const forwarded = String(req.headers['x-forwarded-proto'] || '')
    .split(',')[0]
    .trim();
  const isHttps = req.secure || forwarded === 'https';
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttps,
    maxAge: 8 * 60 * 60 * 1000,
    path: '/',
  };
}

const login = asyncHandler(async (req, res) => {
  const username = sanitizeText(req.body?.username, 80);
  const password = String(req.body?.password || '');

  if (!username || !password) {
    throw httpError(400, 'Username and password are required');
  }

  const admin = await store.readAdmin();
  if (!admin.passwordHash) {
    throw httpError(500, 'Admin account is not initialised. Run npm run setup-admin.');
  }

  const usernameMatch = username === admin.username;
  const passwordMatch = await bcrypt.compare(password, admin.passwordHash);

  if (!usernameMatch || !passwordMatch) {
    throw httpError(401, 'Invalid username or password');
  }

  const token = jwt.sign(
    { username: admin.username, role: 'admin' },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
  );

  res.cookie(process.env.COOKIE_NAME || 'avi_admin_token', token, cookieOptions(req));
  res.json({
    success: true,
    message: 'Login successful',
    data: { username: admin.username },
  });
});

const logout = asyncHandler(async (req, res) => {
  const { maxAge, ...clearOptions } = cookieOptions(req);
  res.clearCookie(process.env.COOKIE_NAME || 'avi_admin_token', clearOptions);
  res.json({ success: true, message: 'Logged out' });
});

const me = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: { username: req.admin.username },
  });
});

module.exports = {
  login,
  logout,
  me,
};
