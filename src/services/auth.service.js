const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { env } = require('../config/env');
const { statusCodes } = require('../constants/statusCodes');
const userRepository = require('../repositories/user.repository');
const AppError = require('../utils/AppError');

const sanitizeUser = (user) => {
  const safeUser = { ...user };
  delete safeUser.passwordHash;
  return safeUser;
};

const signToken = (user) => {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      role: user.role,
      name: `${user.firstName} ${user.lastName}`,
    },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn },
  );
};

const register = async (data) => {
  const existing = await userRepository.findByEmail(data.email);
  if (existing) {
    throw new AppError('Email is already registered', statusCodes.CONFLICT);
  }

  const user = await userRepository.createWithPassword(data);
  return {
    user: sanitizeUser(user),
    token: signToken(user),
  };
};

const login = async ({ email, password }) => {
  const user = await userRepository.findByEmail(email);
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new AppError('Invalid email or password', statusCodes.UNAUTHORIZED);
  }

  if (!user.active) {
    throw new AppError('User account is inactive', statusCodes.FORBIDDEN);
  }

  return {
    user: sanitizeUser(user),
    token: signToken(user),
  };
};

module.exports = { register, login, sanitizeUser };
