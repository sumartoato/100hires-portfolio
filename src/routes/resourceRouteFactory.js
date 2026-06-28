const express = require('express');
const { createResourceController } = require('../controllers/resource.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { validate } = require('../middlewares/validate.middleware');
const {
  createBodySchema,
  idOnlySchema,
  updateBodySchema,
} = require('../validators/resource.validator');

const createResourceRouter = (modelName, label, include) => {
  const router = express.Router();
  const controller = createResourceController(modelName, label, include);

  router.use(authenticate);
  router.get('/', controller.list);
  router.get('/:id', validate(idOnlySchema), controller.get);
  router.post('/', validate(createBodySchema(modelName)), controller.create);
  router.put('/:id', validate(updateBodySchema(modelName)), controller.update);
  router.delete('/:id', validate(idOnlySchema), controller.remove);

  return router;
};

module.exports = { createResourceRouter };
