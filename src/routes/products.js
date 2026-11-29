const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const { verifyToken, checkRole } = require('../middlewares/auth');

router.get('/', verifyToken, productController.getAllProducts);
router.get('/:id', verifyToken, productController.getProductById);
router.post('/', verifyToken, checkRole('ADMIN'), productController.createProduct);
router.put('/:id', verifyToken, checkRole('ADMIN'), productController.updateProduct);
router.delete('/:id', verifyToken, checkRole('ADMIN'), productController.deleteProduct);

module.exports = router;
