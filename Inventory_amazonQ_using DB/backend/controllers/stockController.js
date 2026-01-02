const { StockService } = require('../services');

const addStock = async (req, res) => {
  try {
    const { product_id, quantity, reason } = req.body;
    const userId = req.user?.user_id || null;
    const institutionId = req.user.institution_id;
    
    const movement = await StockService.addStock(product_id, parseInt(quantity), reason, userId, institutionId);
    res.status(201).json({ message: 'Stock added successfully', movement });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const removeStock = async (req, res) => {
  try {
    const { product_id, quantity, reason } = req.body;
    const userId = req.user?.user_id || null;
    const institutionId = req.user.institution_id;
    
    const movement = await StockService.removeStock(product_id, parseInt(quantity), reason, userId, institutionId);
    res.status(201).json({ message: 'Stock removed successfully', movement });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getStockMovements = async (req, res) => {
  try {
    const movements = await StockService.getStockMovements(req.user.institution_id);
    res.json(movements);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getProductMovements = async (req, res) => {
  try {
    const movements = await StockService.getProductMovements(req.params.productId, req.user.institution_id);
    res.json(movements);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { addStock, removeStock, getStockMovements, getProductMovements };