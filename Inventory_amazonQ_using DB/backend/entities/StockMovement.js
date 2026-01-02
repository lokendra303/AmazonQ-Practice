const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
  name: 'StockMovement',
  tableName: 'stock_movements',
  columns: {
    movement_id: {
      type: 'int',
      primary: true,
      generated: true,
    },
    product_id: {
      type: 'int',
    },
    movement_type: {
      type: 'enum',
      enum: ['IN', 'OUT', 'ADJUSTMENT'],
    },
    quantity: {
      type: 'int',
    },
    reason: {
      type: 'varchar',
      length: 255,
      nullable: true,
    },
    reference_number: {
      type: 'varchar',
      length: 100,
      nullable: true,
    },
    user_id: {
      type: 'int',
      nullable: true,
    },
    created_at: {
      type: 'timestamp',
      default: () => 'CURRENT_TIMESTAMP',
    },
  },
  relations: {
    product: {
      type: 'many-to-one',
      target: 'Product',
      joinColumn: { name: 'product_id' },
    },
    user: {
      type: 'many-to-one',
      target: 'User',
      joinColumn: { name: 'user_id' },
    },
  },
});