const jwt = require('jsonwebtoken');
const logger = require('../logs/logger');

const JWT_SECRET = process.env.JWT_SECRET || 'abb-hybrid-scada-secure-key-2026';

/**
 * Middleware to verify JWT tokens
 */
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    logger.warn('Authentication failed: Missing or invalid authorization header', { ip: req.ip, path: req.path });
    return res.status(401).json({ 
      success: false, 
      error: 'Authentication required. Please provide a valid token.' 
    });
  }

  const token = authHeader.split(' ')[1];

  jwt.verify(token, JWT_SECRET, (err, decodedUser) => {
    if (err) {
      const isExpired = err.name === 'TokenExpiredError';
      logger.warn(`Authentication failed: ${isExpired ? 'Token expired' : 'Invalid token'}`, { ip: req.ip, path: req.path });
      return res.status(403).json({ 
        success: false, 
        error: isExpired ? 'Session expired. Please log in again.' : 'Invalid token provided.' 
      });
    }
    
    req.user = decodedUser;
    next();
  });
};

/**
 * Factory for RBAC middleware
 */
const requireRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      logger.warn('Authorization failed: User role undefined', { user: req.user, path: req.path });
      return res.status(403).json({ 
        success: false, 
        error: 'Access denied: Unable to determine user role.' 
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      logger.warn(`Authorization failed: Insufficient permissions (Required: ${allowedRoles.join(',')}, Found: ${req.user.role})`, { 
        userId: req.user.id, 
        path: req.path 
      });
      return res.status(403).json({ 
        success: false, 
        error: 'Access denied: You do not have the required permissions for this action.' 
      });
    }

    next();
  };
};

module.exports = {
  verifyToken,
  requireRoles
};
