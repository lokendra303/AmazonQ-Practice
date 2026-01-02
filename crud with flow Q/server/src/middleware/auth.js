const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;
  
  if (!token) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }
  
  if (token !== 'Bearer valid-token') {
    return res.status(403).json({ error: 'Invalid token.' });
  }
  
  next();
};

module.exports = authMiddleware;