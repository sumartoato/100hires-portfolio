const logger = require('../config/logger');
const { statusCodes } = require('../constants/statusCodes');

const errorHandler = (err, _req, res, _next) => {
  const statusCode = err.statusCode || statusCodes.INTERNAL_SERVER_ERROR;

  logger.error(err.message, {
    stack: err.stack,
    details: err.details,
  });

  res.status(statusCode).json({
    success: false,
    message: statusCode === statusCodes.INTERNAL_SERVER_ERROR ? 'Internal server error' : err.message,
    details: err.details || undefined,
  });
};

module.exports = { errorHandler };
