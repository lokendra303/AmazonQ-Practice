const db = require('../config/mysql');
const ProductDTO = require('../dto/ProductDTO');

class ProductService {
  async getAllProducts(institutionId) {
    const [products] = await db.execute(`
      SELECT product_id, product_name, sku, description, price, category, unit, 
             min_stock_level, is_active, created_at, updated_at, institution_id
      FROM products 
      WHERE is_active = 1 AND institution_id = ?
      ORDER BY created_at DESC
    `, [institutionId]);
    
    return products;
  }

  async getProductById(id, institutionId) {
    const [products] = await db.execute(`
      SELECT product_id, product_name, sku, description, price, category, unit, 
             min_stock_level, is_active, created_at, updated_at, institution_id
      FROM products 
      WHERE product_id = ? AND institution_id = ?
    `, [id, institutionId]);
    
    return products.length > 0 ? products[0] : null;
  }

  async createProduct(productData) {
    const { product_name, sku, description, price, category, unit, min_stock_level, institution_id } = productData;
    
    const [result] = await db.execute(`
      INSERT INTO products (product_name, sku, description, price, category, unit, min_stock_level, is_active, institution_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)
    `, [product_name, sku, description, price, category, unit, min_stock_level, institution_id]);
    
    const productId = result.insertId;
    return await this.getProductById(productId, institution_id);
  }

  async updateProduct(id, productData, institutionId) {
    const { product_name, sku, description, price, category, unit, min_stock_level } = productData;
    
    await db.execute(`
      UPDATE products 
      SET product_name = ?, sku = ?, description = ?, price = ?, category = ?, unit = ?, min_stock_level = ?
      WHERE product_id = ? AND institution_id = ?
    `, [product_name, sku, description, price, category, unit, min_stock_level, id, institutionId]);
    
    return await this.getProductById(id, institutionId);
  }

  async deleteProduct(id, institutionId) {
    await db.execute(`
      UPDATE products 
      SET is_active = 0 
      WHERE product_id = ? AND institution_id = ?
    `, [id, institutionId]);
    
    return true;
  }

  async getLowStockProducts(institutionId) {
    const [products] = await db.execute(`
      SELECT product_id, product_name, sku, description, price, category, unit, 
             min_stock_level, is_active, created_at, updated_at, institution_id
      FROM products 
      WHERE is_active = 1 AND institution_id = ?
      ORDER BY created_at DESC
    `, [institutionId]);
    
    return products;
  }

  async updateStock(id, quantity, institutionId) {
    await db.execute(`
      UPDATE products 
      SET current_stock = ? 
      WHERE product_id = ? AND institution_id = ?
    `, [quantity, id, institutionId]);
    
    return await this.getProductById(id, institutionId);
  }
}

module.exports = new ProductService();