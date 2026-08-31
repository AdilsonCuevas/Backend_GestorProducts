const categoryRepository = require('../repositories/category.repository');

class CategoryService {
    async update(id, data) {

        const existingProduct = await categoryRepository.findById(id);

        if (!existingProduct) {
            const error = new Error();
            error.errors = 'El producto no se encontro';
            error.success = false;
            return error;
        }

        const product = await categoryRepository.update(id, data);

        return product;
    }

    async create(data) {
        return await categoryRepository.create(data);
    }

    async findOne(id) {
        return await categoryRepository.findById(id);
    }

    async delete(id) {
        return await categoryRepository.delete(id);
    }

    async findAll(){
        return await categoryRepository.findAll();
    }
}

module.exports = new CategoryService();