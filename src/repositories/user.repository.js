const AppDataSource = require('../config/database');
const User = require('../entities/User');

class UserRepository {
    getRepository() {
        return AppDataSource.getRepository(User);
    }

    async findByEmail(email) {
        return await this.getRepository().findOne({
            where: {
                email: email
            }
        });
    }

    async findById(id) {
        return await this.getRepository().findOne({
            where: {
                id: Number(id)
            }
        });
    }

    async create(userData) {
        const repository = this.getRepository();
        const user = repository.create(userData);

        return await repository.save(user);
    }
}

module.exports = new UserRepository();