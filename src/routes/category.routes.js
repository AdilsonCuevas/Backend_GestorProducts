const express = require('express');

const categoryController = require('../controllers/category.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.post(
    '/create',
    authMiddleware,
    categoryController.create
);

router.put(
    '/:id',
    authMiddleware,
    categoryController.update
);

router.delete(
    '/:id',
    authMiddleware,
    categoryController.delete
);

router.get(
    '/:id',
    authMiddleware,
    categoryController.findOne
);

router.get(
    '/',
    authMiddleware,
    categoryController.finAll
);

module.exports = router;
