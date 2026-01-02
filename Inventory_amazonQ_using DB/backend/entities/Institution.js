const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
  name: 'Institution',
  tableName: 'institution_info',
  columns: {
    institution_id: {
      type: 'int',
      primary: true,
      generated: true,
    },
    institution_name: {
      type: 'varchar',
      length: 255,
    },
    institution_country: {
      type: 'varchar',
      length: 100,
      nullable: true,
    },
    institution_state: {
      type: 'varchar',
      length: 100,
      nullable: true,
    },
    institution_currency: {
      type: 'varchar',
      length: 10,
      default: 'USD',
    },
    institution_type: {
      type: 'varchar',
      length: 100,
      nullable: true,
    },
    contact_email: {
      type: 'varchar',
      length: 255,
      nullable: true,
    },
    contact_phone: {
      type: 'varchar',
      length: 20,
      nullable: true,
    },
    address_id: {
      type: 'int',
      nullable: true,
    },
    is_active: {
      type: 'boolean',
      default: true,
    },
    created_at: {
      type: 'timestamp',
      default: () => 'CURRENT_TIMESTAMP',
    },
  },
  relations: {
    users: {
      type: 'one-to-many',
      target: 'User',
      inverseSide: 'institution',
    },
    products: {
      type: 'one-to-many',
      target: 'Product',
      inverseSide: 'institution',
    },
  },
});