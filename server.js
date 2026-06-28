const app = require('./src/app');
const { env } = require('./src/config/env');
const logger = require('./src/config/logger');
const prisma = require('./src/config/database');

const server = app.listen(env.port, () => {
  logger.info(`EMR API is running on port ${env.port}`);
});

const shutdown = async (signal) => {
  logger.info(`${signal} received. Shutting down gracefully.`);
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
