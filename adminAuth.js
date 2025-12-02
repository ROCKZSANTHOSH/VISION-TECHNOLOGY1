function adminAuth(req, res, next) {
  // Very simple token-based check for demo purposes.
  const header = req.headers.authorization || '';
  const token = header.replace('Bearer ', '').trim();
  const expected = process.env.ADMIN_TOKEN || 'vision-admin-token';

  if (!token || token !== expected) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  next();
}

module.exports = adminAuth;

function adminAuth(req, res, next) {
  const secret = process.env.ADMIN_SECRET || 'vision-admin';
  const headerSecret = req.headers['x-admin-secret'];

  if (!headerSecret || headerSecret !== secret) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  next();
}

module.exports = adminAuth;


