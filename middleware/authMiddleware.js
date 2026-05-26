const jwt = require('jsonwebtoken');
const User = require('../models/User');

// ================= PROTECT ROUTE =================
exports.protect = async (req, res, next) => {
  try {
    let token;

    // Get Token From Header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    // No Token
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Please login first',
      });
    }

    // Verify Token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find User
    req.user = await User.findById(decoded.id).select('-password');

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid token',
    });
  }
};

// ================= AUTHORIZE ROLES =================
exports.authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Role (${req.user.role}) is not allowed to access this resource`,
      });
    }
    next();
  };
};