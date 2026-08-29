const productRepository = require('../repositories/product.repository');

class productService {
    async update(id, data) {

        const existingProduct = await productRepository.findById(id);

        if (existingProduct) {
            const error = new Error('El producto no se encontro');
            error.statusCode = 409;
            throw error;
        }

        const product = await productRepository.update({id, data});

        return product;
    }

    async create(data) {
        const existingProduct = await productRepository.findByCode(code);

        if (existingProduct) {
            const error = new Error('El producto ya esta registrado');
            error.statusCode = 409;
            throw error;
        }

        const product = await productRepository.create({data});

        return product;
    }

    async findOne(id) {
        const product = await productRepository.findById({id});
        return product;
    }

    async delete(id) {
        const product = await productRepository.delete({id});
        return product;
    }
}