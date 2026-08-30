const categoryRepository = require('../repositories/category.repository');

class categoryService {
    async update(id, data) {

        const existingProduct = await categoryRepository.findById(id);

        if (existingProduct) {
            const error = new Error('El producto no se encontro');
            error.statusCode = 409;
            throw error;
        }

        const product = await categoryRepository.update({id, data});

        return product;
    }

    async create(data) {
        return await productRepository.create({data});
    }

    async findOne(id) {
        return await productRepository.findById({id});
    }

    async delete(id) {
        return await productRepository.delete({id});
    }
}