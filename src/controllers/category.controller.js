const categoryService = require('../services/category.service');

class categoryController {
    async update(req, res, next) {

        try {

            const { id } = req.params;

            const categ = await categoryService.update(
                id,
                req.body
            );

            if (categ.some(catg => catg.success !== undefined)) {
                return res.status(409).json({
                    categ
                });
                
            } else {
                return res.status(200).json({
                    success: true,
                    message: 'Producto actualizado correctamente',
                    data: categ
                });
            }

            

        } catch (error) {
            next(error);
        }
    }

    async create(req, res, next) {
        try {
            const categor = await categoryService.create(req.body);

            if (categor.success !== undefined) {
                return res.status(409).json({
                    success: categor.success,
                    message: categor.errors
                });
            } else {
                return res.status(200).json({
                    success: true,
                    message: 'Producto creado correctamente',
                    data: categor
                });
            }

        } catch (error) {
            next(error);
        }
    }

    async findOne(req, res, next) {
        try {
            const { id } = req.params;

            const product = await categoryService.findOne(id);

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

            const product = await categoryService.delete(id);

            if (product == true) {
                return res.status(200).json({
                success: true,
                message: "producto eliminado",
            });
            } else {
                return res.status(409).json({
                success: false,
                message: "producto no encontrado",
            });
            }

        } catch (error) {
            next(error);
        }
    }
}

module.exports = new categoryController();