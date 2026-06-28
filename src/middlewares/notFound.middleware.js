const { statusCodes } = require('../constants/statusCodes');

const notFoundHandler = (req, res) => {
  res.status(statusCodes.NOT_FOUND).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
};

module.exports = { notFoundHandler };
