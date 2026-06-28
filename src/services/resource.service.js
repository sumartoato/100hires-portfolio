const BaseRepository = require('../repositories/base.repository');
const BaseService = require('./base.service');

const createResourceService = (modelName, label, include) => {
  return new BaseService(new BaseRepository(modelName, include), label);
};

module.exports = { createResourceService };
