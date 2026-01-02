const express = require('express');
const { addStock, removeStock, getStockMovements, getProductMovements } = require('../controllers/stockController');
const auth = require('../middleware/auth');
const { roleAuth } = require('../middleware/roleAuth');
const router = express.Router();

// View stock movements - all authenticated users
router.get('/movements', auth, getStockMovements);
router.get('/movements/:productId', auth, getProductMovements);

// Manage stock - requires inventory management permissions
router.post('/add', roleAuth(['manage_inventory', 'manage_stock']), addStock);
router.post('/remove', roleAuth(['manage_inventory', 'manage_stock']), removeStock);

module.exports = router;