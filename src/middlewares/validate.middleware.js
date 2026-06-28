const { statusCodes } = require('../constants/statusCodes');
const AppError = require('../utils/AppError');

const validate = (schema) => {
  return (req, _res, next) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (!result.success) {
      return next(new AppError('Validation failed', statusCodes.BAD_REQUEST, result.error.flatten()));
    }

    req.validated = result.data;
    return next();
  };
};

module.exports = { validate };
