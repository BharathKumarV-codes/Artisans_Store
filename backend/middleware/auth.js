// Auth middleware - protects routes that require login
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Verify JWT token from Authorization header
const protect = async (req, res, next) => {
  let token;

  // Check if Authorization header has a Bearer token
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Extract the token from "Bearer <token>"
      token = req.headers.authorization.split(' ')[1];

      // Verify the token using our secret key
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from DB (minus password) and attach to request
      req.user = await User.findById(decoded.id).select('-password');

      next(); // Token valid, proceed to route handler
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, invalid token' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};

// Admin middleware - only allows users with role 'admin'
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next(); // User is admin, proceed
  } else {
    res.status(403).json({ message: 'Access denied. Admins only.' });
  }
};

module.exports = { protect, adminOnly };
