class StockMovementDTO {
  static fromEntity(movement) {
    return {
      id: movement.movement_id,
      productId: movement.product_id,
      movementType: movement.movement_type,
      quantity: movement.quantity,
      reason: movement.reason,
      createdAt: movement.created_at,
      productName: movement.product?.product_name
    };
  }
}

module.exports = StockMovementDTO;