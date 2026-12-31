const jwt = require('jsonwebtoken');

function getToken(req) {
  const cookieName = process.env.COOKIE_NAME || 'avi_admin_token';
  if (req.cookies && req.cookies[cookieName]) {
    return req.cookies[cookieName];
  }
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) {
    return header.slice(7);
  }
  return null;
}

function requireAuth(req, res, next) {
  try {
    const token = getToken(req);
    if (!token) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = { username: payload.username };
    return next();
  } catch {
    return res.status(401).json({ success: false, message: 'Invalid or expired session' });
  }
}

module.exports = {
  requireAuth,
  getToken,
};
