const AppDataSource = require('../config/database');
const Category = require('../entities/Category');

class categoryRepository {
    getRepository() {
        return AppDataSource.getRepository(Category);
    }

    async update(id, categoryData) {

        const repository = this.getRepository();

        await repository.update(id, categoryData);

        return await this.findById(id);
    }

    async create(categoryData) {

        const repository = this.getRepository();

        const produc = repository.create(categoryData);

        return await repository.save(produc);
    }

    async findById(id) {
        return await this.getRepository().findOne({
            where: {
                id
            }
        });
    }

    async delete(id) {
        const repository = this.getRepository();

        const produc = await this.findById(id);

        if (!produc) {
            return false;
        }

        await repository.remove(produc);

        return true;
    }

}