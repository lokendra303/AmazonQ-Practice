const express = require('express');
const { createVariant, getVariantsByProduct, getAllVariants, updateVariant, deleteVariant } = require('../controllers/variantController');
const auth = require('../middleware/auth');
const router = express.Router();

router.use(auth);

router.post('/', createVariant);
router.get('/', getAllVariants);
router.get('/product/:productId', getVariantsByProduct);
router.put('/:id', updateVariant);
router.delete('/:id', deleteVariant);

module.exports = router;