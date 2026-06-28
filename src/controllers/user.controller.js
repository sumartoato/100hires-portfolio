const authService = require('../services/auth.service');
const { statusCodes } = require('../constants/statusCodes');
const { success } = require('../helpers/apiResponse');
const userRepository = require('../repositories/user.repository');
const AppError = require('../utils/AppError');

const list = async (_req, res, next) => {
  try {
    const users = await userRepository.findMany();
    return success(res, users.map(authService.sanitizeUser), 'User list');
  } catch (error) {
    return next(error);
  }
};

const get = async (req, res, next) => {
  try {
    const user = await userRepository.findById(req.params.id);
    if (!user) {
      throw new AppError('User not found', statusCodes.NOT_FOUND);
    }

    return success(res, authService.sanitizeUser(user), 'User details');
  } catch (error) {
    return next(error);
  }
};

const create = async (req, res, next) => {
  try {
    const existing = await userRepository.findByEmail(req.validated.body.email);
    if (existing) {
      throw new AppError('Email is already registered', statusCodes.CONFLICT);
    }

    const user = await userRepository.createWithPassword(req.validated.body);
    return success(res, authService.sanitizeUser(user), 'User created', statusCodes.CREATED);
  } catch (error) {
    return next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const existing = await userRepository.findById(req.params.id);
    if (!existing) {
      throw new AppError('User not found', statusCodes.NOT_FOUND);
    }

    const user = await userRepository.updateWithPassword(req.params.id, req.validated.body);
    return success(res, authService.sanitizeUser(user), 'User updated');
  } catch (error) {
    return next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    const existing = await userRepository.findById(req.params.id);
    if (!existing) {
      throw new AppError('User not found', statusCodes.NOT_FOUND);
    }

    await userRepository.delete(req.params.id);
    return res.status(statusCodes.NO_CONTENT).send();
  } catch (error) {
    return next(error);
  }
};

module.exports = { list, get, create, update, remove };
