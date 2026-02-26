const jwt = require('jsonwebtoken');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized to access this route' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Not authorized to access this route' });
  }
};

const authorize = (roles) => {
  return async (req, res, next) => {
    const User = require('../models/User');
    const user = await User.findById(req.userId);

    if (!roles.includes(user.role)) {
      return res.status(403).json({ success: false, message: 'Not authorized to access this resource' });
    }
    next();
  };
};

module.exports = { protect, authorize };
