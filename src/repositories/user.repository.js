const bcrypt = require('bcryptjs');
const BaseRepository = require('./base.repository');

class UserRepository extends BaseRepository {
  constructor() {
    super('user');
  }

  findByEmail(email) {
    return this.model.findUnique({ where: { email } });
  }

  async createWithPassword(data) {
    const passwordHash = await bcrypt.hash(data.password, 12);
    const userData = { ...data };
    delete userData.password;
    return this.create({ ...userData, passwordHash });
  }

  async updateWithPassword(id, data) {
    const userData = { ...data };
    delete userData.passwordHash;

    if (userData.password) {
      userData.passwordHash = await bcrypt.hash(userData.password, 12);
      delete userData.password;
    }

    return this.update(id, userData);
  }
}

module.exports = new UserRepository();
