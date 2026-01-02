const AppDataSource = require('../config/dataSource');
const StockMovementDTO = require('../dto/StockMovementDTO');
const ProductService = require('./ProductService');

class StockService {
  constructor() {
    this.stockMovementRepository = null;
  }

  async initialize() {
    if (!this.stockMovementRepository) {
      this.stockMovementRepository = AppDataSource.getRepository('StockMovement');
    }
  }

  async addStock(productId, quantity, reason = 'Stock addition', userId = null, institutionId) {
    await this.initialize();
    
    const product = await ProductService.getProductById(productId, institutionId);
    if (!product) {
      throw new Error('Product not found');
    }

    const newQuantity = product.currentStock + quantity;
    await ProductService.updateStock(productId, newQuantity, institutionId);

    const movement = this.stockMovementRepository.create({
      product_id: productId,
      movement_type: 'IN',
      quantity,
      reason,
      user_id: userId
    });

    const savedMovement = await this.stockMovementRepository.save(movement);
    return StockMovementDTO.fromEntity(savedMovement);
  }

  async removeStock(productId, quantity, reason = 'Stock removal', userId = null, institutionId) {
    await this.initialize();
    
    const product = await ProductService.getProductById(productId, institutionId);
    if (!product) {
      throw new Error('Product not found');
    }

    if (product.currentStock < quantity) {
      throw new Error('Insufficient stock');
    }

    const newQuantity = product.currentStock - quantity;
    await ProductService.updateStock(productId, newQuantity, institutionId);

    const movement = this.stockMovementRepository.create({
      product_id: productId,
      movement_type: 'OUT',
      quantity,
      reason,
      user_id: userId
    });

    const savedMovement = await this.stockMovementRepository.save(movement);
    return StockMovementDTO.fromEntity(savedMovement);
  }

  async getStockMovements(institutionId) {
    await this.initialize();
    const movements = await this.stockMovementRepository
      .createQueryBuilder('movement')
      .leftJoinAndSelect('movement.product', 'product')
      .where('product.institution_id = :institutionId', { institutionId })
      .orderBy('movement.created_at', 'DESC')
      .getMany();
    return movements.map(movement => StockMovementDTO.fromEntity(movement));
  }

  async getProductMovements(productId, institutionId) {
    await this.initialize();
    const movements = await this.stockMovementRepository
      .createQueryBuilder('movement')
      .leftJoinAndSelect('movement.product', 'product')
      .where('movement.product_id = :productId', { productId })
      .andWhere('product.institution_id = :institutionId', { institutionId })
      .orderBy('movement.created_at', 'DESC')
      .getMany();
    return movements.map(movement => StockMovementDTO.fromEntity(movement));
  }
}

module.exports = new StockService();