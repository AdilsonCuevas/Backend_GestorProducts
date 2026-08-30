const productRepository = require('../repositories/product.repository');

class ProductService {
    async update(id, data) {

        const existingProduct = await productRepository.findById(id);

        if (!existingProduct) {
            const error = new Error();
            error.errors = 'El producto no se encontro';
            error.success = false;
            return error;
        }

        const product = await productRepository.update(id, data);

        return product;
    }

    async create(data) {
        const { code } = data;
        const existingProduct = await productRepository.findByCode(code);

        if (existingProduct) {
            const error = new Error();
            error.errors = 'El producto ya esta registrado';
            error.success = false;
            return error;
        }

        const product = await productRepository.create(data);

        return product;
    }

    async findOne(id) {
        return await productRepository.findById(id);
    }

    async findAll(){
        return await productRepository.findAll();
    }

    async delete(id) {
        return await productRepository.delete(id);
    }
}

module.exports = new ProductService();