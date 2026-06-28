const { PrismaClient } = require('@prisma/client');
const logger = require('./logger');

const prisma = new PrismaClient({
  log: [
    { emit: 'event', level: 'query' },
    { emit: 'event', level: 'error' },
    { emit: 'event', level: 'warn' },
  ],
});

prisma.$on('error', (event) => logger.error(event.message));
prisma.$on('warn', (event) => logger.warn(event.message));
prisma.$on('query', (event) => logger.debug(`${event.query} ${event.duration}ms`));

module.exports = prisma;
