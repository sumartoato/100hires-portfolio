const { statusCodes } = require('../constants/statusCodes');
const AppError = require('../utils/AppError');

class BaseService {
  constructor(repository, label) {
    this.repository = repository;
    this.label = label;
  }

  list(options) {
    return this.repository.findMany(options);
  }

  async get(id) {
    const entity = await this.repository.findById(id);
    if (!entity) {
      throw new AppError(`${this.label} not found`, statusCodes.NOT_FOUND);
    }
    return entity;
  }

  create(data) {
    return this.repository.create(data);
  }

  async update(id, data) {
    await this.get(id);
    return this.repository.update(id, data);
  }

  async remove(id) {
    await this.get(id);
    return this.repository.delete(id);
  }
}

module.exports = BaseService;
