const auth = require('./auth');

const adminAuth = async (req, res, next) => {
  auth(req, res, () => {
    if (req.user.user_type !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
    }
    next();
  });
};

module.exports = adminAuth;