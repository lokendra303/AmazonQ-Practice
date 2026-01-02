// Placeholder controller - implement services later
const createVariant = async (req, res) => {
  res.status(501).json({ message: 'Variants feature not implemented yet' });
};

const getVariantsByProduct = async (req, res) => {
  res.json([]);
};

const getAllVariants = async (req, res) => {
  res.json([]);
};

const updateVariant = async (req, res) => {
  res.status(501).json({ message: 'Variants feature not implemented yet' });
};

const deleteVariant = async (req, res) => {
  res.status(501).json({ message: 'Variants feature not implemented yet' });
};

module.exports = { createVariant, getVariantsByProduct, getAllVariants, updateVariant, deleteVariant };