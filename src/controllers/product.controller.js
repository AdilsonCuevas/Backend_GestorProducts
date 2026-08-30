const productService = require('../services/product.service');

class productController{
    async update(req, res, next) {

        try {

            const { id } = req.params;

            const product = await productService.update(
                id,
                req.body
            );

            if (product.success !== undefined) {
                return res.status(401).json({
                    success: product.success,
                    message: product.errors
                });
            } else {
                return res.status(200).json({
                    success: true,
                    message: 'Producto actualizado correctamente',
                    data: product
                });
            }

            

        } catch (error) {
            next(error);
        }
    }

    async create(req, res, next) {
        try {
            const product = await productService.create(req.body);

            return res.status(200).json({
                success: true,
                message: 'Producto creado correctamente',
                data: product
            });

        } catch (error) {
            next(error);
        }
    }

    async findOne(req, res, next) {
        try {
            const { id } = req.params;

            const product = await productService.findOne(id);

            return res.status(200).json({
                success: true,
                message: product
            });

        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const { id } = req.params;

            const product = await productService.delete(id);

            if (product == true) {
                return res.status(200).json({
                success: true,
                message: "producto eliminado",
            });
            } else {
                return res.status(200).json({
                success: false,
                message: "producto no encontrado",
            });
            }

        } catch (error) {
            next(error);
        }
    }

    async finAll(req, res, next) {
        try {

            const products = await productService.findAll();

            return res.status(200).json({
                success: true,
                message: products
            });

        } catch (error) {
            next(error);
        }
    }
}

module.exports = new productController();