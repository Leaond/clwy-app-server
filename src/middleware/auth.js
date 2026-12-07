const jwt = require('jsonwebtoken');
const store = require('../store');
const { fail } = require('../utils/respond');

const SECRET = process.env.JWT_SECRET || 'clwy-app-server-dev-secret';
const EXPIRES_IN = '7d';

function sign(userId) {
  return jwt.sign({ userId }, SECRET, { expiresIn: EXPIRES_IN });
}

function resolveUser(req) {
  const [scheme, token] = (req.get('authorization') || '').split(' ');
  if (!token || scheme.toLowerCase() !== 'bearer') return null;
  try {
    const payload = jwt.verify(token, SECRET);
    return store.findUser(payload.userId);
  } catch {
    return null;
  }
}

function requireAuth(req, res, next) {
  const user = resolveUser(req);
  if (!user) return fail(res, 401, '请先登录。');
  req.user = user;
  return next();
}

function optionalAuth(req, res, next) {
  req.user = resolveUser(req);
  return next();
}

module.exports = { sign, requireAuth, optionalAuth };
