const jwt = require('jsonwebtoken');
const { env } = require('../config/env');
const { statusCodes } = require('../constants/statusCodes');
const AppError = require('../utils/AppError');

const authenticate = (req, _res, next) => {
  const header = req.headers.authorization;
  const token = header && header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return next(new AppError('Authentication token is required', statusCodes.UNAUTHORIZED));
  }

  try {
    req.user = jwt.verify(token, env.jwtSecret);
    return next();
  } catch {
    return next(new AppError('Invalid or expired token', statusCodes.UNAUTHORIZED));
  }
};

const authorize = (...allowedRoles) => {
  return (req, _res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return next(new AppError('You do not have permission to access this resource', statusCodes.FORBIDDEN));
    }

    return next();
  };
};

module.exports = { authenticate, authorize };
