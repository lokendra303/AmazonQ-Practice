const jwt = require('jsonwebtoken');
const db = require('../config/mysql');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Get user from database
    const [users] = await db.execute(`
      SELECT u.user_id as id, u.login_id as loginId, u.display_name as displayName, 
             u.first_name as firstName, u.last_name as lastName, u.user_type as userType,
             u.status, u.institution_id as institutionId
      FROM user_info u 
      WHERE u.user_id = ? AND u.status = 'active'
    `, [decoded.userId]);
    
    if (users.length === 0) {
      return res.status(401).json({ message: 'Invalid token.' });
    }

    const user = users[0];
    
    // Set permissions based on user type
    user.permissions = user.userType === 'admin' ? ['all'] : [];
    user.user_type = user.userType; // Ensure compatibility
    
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token.' });
  }
};

module.exports = auth;