const express = require('express');
const { createSale, getSales, getProfitAnalysis, getTopProducts, createWaste, getWaste, getWasteAnalysis } = require('../controllers/salesController');
const auth = require('../middleware/auth');
const { roleAuth } = require('../middleware/roleAuth');
const router = express.Router();

// Create sales - sales representatives and above
router.post('/', roleAuth(['create_sales', 'manage_sales']), createSale);

// View sales and reports - requires sales access
router.get('/', roleAuth(['view_sales', 'manage_sales', 'view_reports']), getSales);
router.get('/profit-analysis', roleAuth(['view_reports', 'manage_sales']), getProfitAnalysis);
router.get('/top-products', roleAuth(['view_reports', 'manage_sales']), getTopProducts);

// Waste management - requires inventory or sales management
router.post('/waste', roleAuth(['manage_inventory', 'manage_sales']), createWaste);
router.get('/waste', roleAuth(['view_reports', 'manage_inventory', 'manage_sales']), getWaste);
router.get('/waste-analysis', roleAuth(['view_reports', 'manage_inventory', 'manage_sales']), getWasteAnalysis);

module.exports = router;