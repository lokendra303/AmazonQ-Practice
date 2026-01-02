const mysql = require('mysql2/promise');
require('dotenv').config();

async function setupPermissions() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      ssl: process.env.DB_SSL === 'true' ? {
        rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== 'false'
      } : false
    });

    console.log('Connected to database');

    // Check if permissions table exists
    const [tables] = await connection.execute(
      "SHOW TABLES LIKE 'permissions'"
    );

    if (tables.length === 0) {
      console.log('Creating permissions table...');
      await connection.execute(`
        CREATE TABLE permissions (
          permission_id INT PRIMARY KEY AUTO_INCREMENT,
          permission_name VARCHAR(50) UNIQUE NOT NULL,
          description TEXT
        )
      `);
    }

    // Insert default permissions
    const permissions = [
      ['view_products', 'View products and inventory items'],
      ['manage_products', 'Create, edit, and delete products'],
      ['view_inventory', 'View inventory levels and stock'],
      ['manage_inventory', 'Add and remove stock, manage inventory'],
      ['manage_stock', 'Add and remove stock'],
      ['view_sales', 'View sales data and transactions'],
      ['create_sales', 'Create new sales orders'],
      ['manage_sales', 'Full sales management access'],
      ['view_reports', 'View analytics and reports'],
      ['manage_users', 'Create and manage user accounts'],
      ['admin_access', 'Full administrative access']
    ];

    for (const [name, description] of permissions) {
      try {
        await connection.execute(
          'INSERT IGNORE INTO permissions (permission_name, description) VALUES (?, ?)',
          [name, description]
        );
      } catch (error) {
        console.log(`Permission ${name} already exists`);
      }
    }

    console.log('✅ Permissions setup completed');
    await connection.end();
  } catch (error) {
    console.error('Setup failed:', error);
  }
}

setupPermissions();