const express = require('express');

const productController = require('../controllers/product.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.post(
    '/create',
    authMiddleware,
    productController.create
);

router.put(
    '/:id',
    authMiddleware,
    productController.update
);

router.delete(
    '/:id',
    authMiddleware,
    productController.delete
);

router.get(
    '/:id',
    authMiddleware,
    productController.findOne
);

module.exports = router;