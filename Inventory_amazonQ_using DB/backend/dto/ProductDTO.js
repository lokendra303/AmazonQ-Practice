class ProductDTO {
  static fromEntity(product) {
    return {
      id: product.product_id,
      name: product.product_name,
      sku: product.sku,
      description: product.description,
      price: product.price,
      category: product.category,
      unit: product.unit,
      currentStock: product.current_stock,
      minStockLevel: product.min_stock_level,
      isActive: product.is_active,
      createdAt: product.created_at
    };
  }
}

module.exports = ProductDTO;