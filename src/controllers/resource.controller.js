const { statusCodes } = require('../constants/statusCodes');
const { success } = require('../helpers/apiResponse');
const { createResourceService } = require('../services/resource.service');

const createResourceController = (modelName, label, include) => {
  const service = createResourceService(modelName, label, include);

  return {
    list: async (_req, res, next) => {
      try {
        const items = await service.list();
        return success(res, items, `${label} list`);
      } catch (error) {
        return next(error);
      }
    },

    get: async (req, res, next) => {
      try {
        const item = await service.get(req.params.id);
        return success(res, item, `${label} details`);
      } catch (error) {
        return next(error);
      }
    },

    create: async (req, res, next) => {
      try {
        const item = await service.create(req.validated.body);
        return success(res, item, `${label} created`, statusCodes.CREATED);
      } catch (error) {
        return next(error);
      }
    },

    update: async (req, res, next) => {
      try {
        const item = await service.update(req.params.id, req.validated.body);
        return success(res, item, `${label} updated`);
      } catch (error) {
        return next(error);
      }
    },

    remove: async (req, res, next) => {
      try {
        await service.remove(req.params.id);
        return res.status(statusCodes.NO_CONTENT).send();
      } catch (error) {
        return next(error);
      }
    },
  };
};

module.exports = { createResourceController };
