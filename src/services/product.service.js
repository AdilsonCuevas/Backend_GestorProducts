const productRepository = require('../repositories/product.repository');

class ProductService {
    async update(id, data) {

        const existingProduct = await productRepository.findById(id);

        if (!existingProduct) {
            const error = new Error('El producto no se encontro');
            error.statusCode = 409;
            return error;
        }

        const product = await productRepository.update(id, data);

        return product;
    }

    async create(data) {
        const { code } = data;
        const existingProduct = await productRepository.findByCode(code);

        if (existingProduct) {
            const error = new Error('El producto ya esta registrado');
            error.statusCode = 409;
            return error;
        }

        const product = await productRepository.create(data);

        return product;
    }

    async findOne(id) {
        return await productRepository.findById(id);
    }

    async delete(id) {
        return await productRepository.delete(id);
    }
}

module.exports = new ProductService();