const express = require('express');

const router = express.Router();
const productController = require('../controllers/product.controller');

router.get(
    '/productos',
    productController.finAll
);

module.exports = router;
