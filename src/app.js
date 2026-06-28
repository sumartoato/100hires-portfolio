const cors = require('cors');
const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');

const { env } = require('./config/env');
const logger = require('./config/logger');
const { setupSwagger } = require('./config/swagger');
const routes = require('./routes');
const { errorHandler } = require('./middlewares/error.middleware');
const { notFoundHandler } = require('./middlewares/notFound.middleware');
const { rateLimiter } = require('./middlewares/rateLimiter.middleware');

const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(rateLimiter);
app.use(
  morgan('combined', {
    stream: {
      write: (message) => logger.http(message.trim()),
    },
  }),
);

setupSwagger(app);
app.use(env.apiPrefix, routes);
app.get('/', (_req, res) => {
  res.json({
    name: 'EMR Backend API',
    status: 'ok',
    docs: '/api-docs',
  });
});

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
