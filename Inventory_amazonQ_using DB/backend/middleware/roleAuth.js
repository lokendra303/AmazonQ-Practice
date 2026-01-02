const auth = require('./auth');

const roleAuth = (requiredPermissions = []) => {
  return async (req, res, next) => {
    auth(req, res, () => {
      // If no specific permissions required, just check if user is authenticated
      if (requiredPermissions.length === 0) {
        return next();
      }

      // Admin users have all permissions
      if (req.user.user_type === 'admin') {
        return next();
      }

      // Check if user has required permissions
      const userPermissions = req.user.permissions || [];
      const hasPermission = requiredPermissions.some(permission => 
        userPermissions.includes(permission)
      );

      if (!hasPermission) {
        return res.status(403).json({ 
          message: 'Access denied. Insufficient permissions.',
          required: requiredPermissions,
          userPermissions: userPermissions
        });
      }

      next();
    });
  };
};

// Specific role checks
const adminOnly = (req, res, next) => {
  auth(req, res, () => {
    // Allow if user is admin type OR has Company Admin role
    const hasAdminRole = req.user.roleName === 'Company Admin';
    if (req.user.user_type !== 'admin' && !hasAdminRole) {
      return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
    }
    next();
  });
};

const managerOrAdmin = (req, res, next) => {
  auth(req, res, () => {
    const allowedTypes = ['admin', 'manager'];
    const hasManagerPermission = req.user.permissions?.includes('manage_inventory') || 
                                req.user.permissions?.includes('manage_sales');
    
    if (!allowedTypes.includes(req.user.user_type) && !hasManagerPermission) {
      return res.status(403).json({ message: 'Access denied. Manager or Admin privileges required.' });
    }
    next();
  });
};

module.exports = { roleAuth, adminOnly, managerOrAdmin };