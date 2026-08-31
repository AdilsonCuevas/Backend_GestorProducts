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

        const productData = {
            ...data,
            category: {
                id: Number(data.category_id)
            }
        };
        delete productData.category_id;
        const product = await productRepository.update(id, productData);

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

        const productData = {
            ...data,
            category: {
                id: Number(data.category_id)
            }
        };
        delete productData.category_id;

        const product = await productRepository.create(productData);

        return product;
    }

    async findOne(id) {
        
        return await productRepository.findById(id);
    }

    async findAll(){
        const producs = await productRepository.findAll();
        producs.forEach((product) => {
            product.category_id = product.category.id;
            delete product.category;
        });

        return producs;
    }

    async delete(id) {
        return await productRepository.delete(id);
    }
}

module.exports = new ProductService();