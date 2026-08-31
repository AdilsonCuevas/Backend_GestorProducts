const AppDataSource = require('../config/database');
const Category = require('../entities/Category');

class CategoryRepository {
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
        const prod = repository.create(categoryData);

        return await repository.save(prod);
    }

    async findById(id) {
        return await this.getRepository().findOne({
            where: {
                id: Number(id)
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

    async findAll(){
        return await this.getRepository().find();
    }

}

module.exports = new CategoryRepository();