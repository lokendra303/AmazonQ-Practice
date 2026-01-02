const express = require('express');
const { createProduct, getProducts, getProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const auth = require('../middleware/auth');
const { roleAuth } = require('../middleware/roleAuth');
const router = express.Router();

// View products - all authenticated users
router.get('/', auth, getProducts);
router.get('/:id', auth, getProduct);

// Manage products - requires product management permissions
router.post('/', roleAuth(['manage_products', 'manage_inventory']), createProduct);
router.put('/:id', roleAuth(['manage_products', 'manage_inventory']), updateProduct);
router.delete('/:id', roleAuth(['manage_products', 'manage_inventory']), deleteProduct);

module.exports = router;