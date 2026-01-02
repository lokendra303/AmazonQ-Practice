const mysql = require('mysql2/promise');
require('dotenv').config();

async function fixAuthError() {
  let connection;
  try {
    // Test database connection
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      ssl: process.env.DB_SSL === 'true' ? {
        rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== 'false'
      } : false
    });

    console.log('✅ Database connection successful');

    // Check if required tables exist
    const [tables] = await connection.execute("SHOW TABLES");
    const tableNames = tables.map(row => Object.values(row)[0]);
    
    console.log('📋 Existing tables:', tableNames);

    // Check if roles table exists
    if (!tableNames.includes('roles')) {
      console.log('❌ Roles table missing - this is likely causing the 500 error');
      console.log('🔧 Creating roles table...');
      
      await connection.execute(`
        CREATE TABLE roles (
          role_id INT PRIMARY KEY AUTO_INCREMENT,
          role_name VARCHAR(100) NOT NULL,
          description TEXT,
          institution_id INT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (institution_id) REFERENCES institution_info(institution_id)
        )
      `);
    }

    // Check if permissions table exists
    if (!tableNames.includes('permissions')) {
      console.log('🔧 Creating permissions table...');
      
      await connection.execute(`
        CREATE TABLE permissions (
          permission_id INT PRIMARY KEY AUTO_INCREMENT,
          permission_name VARCHAR(100) NOT NULL UNIQUE,
          description TEXT,
          module VARCHAR(50)
        )
      `);
    }

    // Check if role_permissions table exists
    if (!tableNames.includes('role_permissions')) {
      console.log('🔧 Creating role_permissions table...');
      
      await connection.execute(`
        CREATE TABLE role_permissions (
          role_id INT,
          permission_id INT,
          PRIMARY KEY (role_id, permission_id),
          FOREIGN KEY (role_id) REFERENCES roles(role_id) ON DELETE CASCADE,
          FOREIGN KEY (permission_id) REFERENCES permissions(permission_id) ON DELETE CASCADE
        )
      `);
    }

    // Check if user_info has role_id column
    const [columns] = await connection.execute("DESCRIBE user_info");
    const columnNames = columns.map(col => col.Field);
    
    if (!columnNames.includes('role_id')) {
      console.log('🔧 Adding role_id column to user_info...');
      await connection.execute('ALTER TABLE user_info ADD COLUMN role_id INT');
      await connection.execute('ALTER TABLE user_info ADD FOREIGN KEY (role_id) REFERENCES roles(role_id)');
    }

    // Insert default permissions if they don't exist
    const [permissionCount] = await connection.execute('SELECT COUNT(*) as count FROM permissions');
    if (permissionCount[0].count === 0) {
      console.log('🔧 Inserting default permissions...');
      await connection.execute(`
        INSERT INTO permissions (permission_name, description, module) VALUES
        ('view_products', 'View products', 'products'),
        ('add_products', 'Add new products', 'products'),
        ('edit_products', 'Edit existing products', 'products'),
        ('delete_products', 'Delete products', 'products'),
        ('view_inventory', 'View inventory levels', 'inventory'),
        ('manage_stock', 'Add/Remove stock', 'inventory'),
        ('view_sales', 'View sales data', 'sales'),
        ('create_sales', 'Create sales orders', 'sales'),
        ('view_reports', 'View reports', 'reports'),
        ('manage_users', 'Manage users', 'users'),
        ('manage_roles', 'Manage roles and permissions', 'users')
      `);
    }

    // Insert default roles for institution 1 if they don't exist
    const [roleCount] = await connection.execute('SELECT COUNT(*) as count FROM roles WHERE institution_id = 1');
    if (roleCount[0].count === 0) {
      console.log('🔧 Inserting default roles...');
      await connection.execute(`
        INSERT INTO roles (role_name, description, institution_id) VALUES
        ('Company Admin', 'Full access to all features', 1),
        ('Inventory Manager', 'Manage products and inventory', 1),
        ('Sales Manager', 'Manage sales and view reports', 1),
        ('Product Manager', 'Manage products only', 1),
        ('Sales Representative', 'Create sales orders only', 1),
        ('Viewer', 'View-only access', 1)
      `);

      // Assign permissions to Company Admin role (role_id = 1)
      await connection.execute(`
        INSERT INTO role_permissions (role_id, permission_id) 
        SELECT 1, permission_id FROM permissions
      `);
    }

    // Update admin user to have Company Admin role
    await connection.execute('UPDATE user_info SET role_id = 1 WHERE login_id = "admin"');

    console.log('✅ Database setup completed successfully!');
    console.log('🚀 You can now restart your server and try authentication again');

  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.code === 'ER_NO_SUCH_TABLE') {
      console.log('💡 Suggestion: Run the database schema setup first');
    }
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

fixAuthError();