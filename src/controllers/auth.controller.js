const authService = require('../services/auth.service');
const { success } = require('../helpers/apiResponse');
const { statusCodes } = require('../constants/statusCodes');

const register = async (req, res, next) => {
  try {
    const payload = await authService.register(req.validated.body);
    return success(res, payload, 'User registered', statusCodes.CREATED);
  } catch (error) {
    return next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const payload = await authService.login(req.validated.body);
    return success(res, payload, 'Login successful');
  } catch (error) {
    return next(error);
  }
};

const me = (req, res) => {
  return success(res, req.user, 'Authenticated user');
};

module.exports = { register, login, me };
