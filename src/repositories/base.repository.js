const prisma = require('../config/database');

class BaseRepository {
  constructor(modelName, defaultInclude = undefined) {
    this.modelName = modelName;
    this.defaultInclude = defaultInclude;
  }

  get model() {
    return prisma[this.modelName];
  }

  findMany(options = {}) {
    return this.model.findMany({
      orderBy: { createdAt: 'desc' },
      include: this.defaultInclude,
      ...options,
    });
  }

  findById(id, options = {}) {
    return this.model.findUnique({
      where: { id: Number(id) },
      include: this.defaultInclude,
      ...options,
    });
  }

  create(data) {
    return this.model.create({ data });
  }

  update(id, data) {
    return this.model.update({
      where: { id: Number(id) },
      data,
    });
  }

  delete(id) {
    return this.model.delete({
      where: { id: Number(id) },
    });
  }

  count(where = {}) {
    return this.model.count({ where });
  }
}

module.exports = BaseRepository;
