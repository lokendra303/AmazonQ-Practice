const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
  name: 'User',
  tableName: 'user_info',
  columns: {
    user_id: {
      type: 'int',
      primary: true,
      generated: true,
    },
    login_id: {
      type: 'varchar',
      length: 50,
      unique: true,
    },
    display_name: {
      type: 'varchar',
      length: 100,
    },
    first_name: {
      type: 'varchar',
      length: 50,
    },
    last_name: {
      type: 'varchar',
      length: 50,
    },
    password: {
      type: 'varchar',
      length: 255,
    },
    user_type: {
      type: 'enum',
      enum: ['admin', 'manager', 'employee'],
      default: 'employee',
    },
    status: {
      type: 'enum',
      enum: ['active', 'inactive'],
      default: 'active',
    },
    institution_id: {
      type: 'int',
      default: 1,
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
  },
});