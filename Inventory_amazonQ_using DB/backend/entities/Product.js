const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
  name: 'Product',
  tableName: 'products',
  columns: {
    product_id: {
      type: 'int',
      primary: true,
      generated: true,
    },
    product_name: {
      type: 'varchar',
      length: 255,
    },
    sku: {
      type: 'varchar',
      length: 100,
      unique: true,
      nullable: true,
    },
    description: {
      type: 'text',
      nullable: true,
    },
    price: {
      type: 'decimal',
      precision: 10,
      scale: 2,
      nullable: true,
    },
    category: {
      type: 'varchar',
      length: 100,
      nullable: true,
    },
    unit: {
      type: 'varchar',
      length: 50,
      nullable: true,
    },
    min_stock_level: {
      type: 'int',
      nullable: true,
    },
    current_stock: {
      type: 'int',
      default: 0,
    },
    is_active: {
      type: 'boolean',
      default: true,
    },
    institution_id: {
      type: 'int',
    },
    created_at: {
      type: 'timestamp',
      default: () => 'CURRENT_TIMESTAMP',
    },
    updated_at: {
      type: 'timestamp',
      default: () => 'CURRENT_TIMESTAMP',
      onUpdate: 'CURRENT_TIMESTAMP',
    },
  },
  relations: {
    institution: {
      type: 'many-to-one',
      target: 'Institution',
      joinColumn: { name: 'institution_id' },
    },
    stockMovements: {
      type: 'one-to-many',
      target: 'StockMovement',
      inverseSide: 'product',
    },
  },
});