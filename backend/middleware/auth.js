const jwt = require('jsonwebtoken');
// usage: auth() any logged-in user, auth('admin') admin only
module.exports = (...roles) => (req, res, next) => {
  const token = (req.headers.authorization || '').replace('Bearer ', '') || req.query.token;
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    if (roles.length && !roles.includes(req.user.role)) return res.status(403).json({ error: 'Access Denied' });
    next();
  } catch { res.status(401).json({ error: 'Please login first' }); }
};
