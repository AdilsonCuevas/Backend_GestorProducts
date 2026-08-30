const AppDataSource = require('../config/database');
const Products = require('../entities/Product');

class ProductRepository {
    getRepository() {
        return AppDataSource.getRepository(Products);
    }

    async update(id, productData) {

        const repository = this.getRepository();

        await repository.update(id, productData);

        return await this.findById(id);
    }

    async create(productData) {
    
        const repository = this.getRepository();

        const produc = repository.create(productData);

        return await repository.save(produc);
    }

    async findById(id) {
        return await this.getRepository().findOne({
            where: {
                id: Number(id)
            },
            relations: {
                category: true
            }
        });
    }

    async findAll(){
        return await this.getRepository().find({
            relations: {
                category: true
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

    async findByCode(code) {
        return await this.getRepository().findOne({
            where: {
                code: code
            }
        });
    }
}

module.exports = new ProductRepository();