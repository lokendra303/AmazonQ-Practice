const mysql = require('mysql2/promise');
require('dotenv').config();

async function setupDatabase() {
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

    // Create roles table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS roles (
        role_id INT PRIMARY KEY AUTO_INCREMENT,
        role_name VARCHAR(100) NOT NULL,
        description TEXT,
        institution_id INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY unique_role_per_institution (role_name, institution_id),
        FOREIGN KEY (institution_id) REFERENCES institution_info(institution_id)
      )
    `);
    console.log('✅ Roles table created');

    // Create permissions table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS permissions (
        permission_id INT PRIMARY KEY AUTO_INCREMENT,
        permission_name VARCHAR(100) NOT NULL UNIQUE,
        description TEXT,
        module VARCHAR(50)
      )
    `);
    console.log('✅ Permissions table created');

    // Create role_permissions table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS role_permissions (
        role_id INT,
        permission_id INT,
        PRIMARY KEY (role_id, permission_id),
        FOREIGN KEY (role_id) REFERENCES roles(role_id) ON DELETE CASCADE,
        FOREIGN KEY (permission_id) REFERENCES permissions(permission_id) ON DELETE CASCADE
      )
    `);
    console.log('✅ Role permissions table created');

    // Insert permissions
    const permissions = [
      ['view_products', 'View products', 'products'],
      ['manage_products', 'Add/Edit/Delete products', 'products'],
      ['view_inventory', 'View inventory levels', 'inventory'],
      ['manage_inventory', 'Add/Remove stock', 'inventory'],
      ['manage_stock', 'Manage stock levels', 'inventory'],
      ['view_sales', 'View sales data', 'sales'],
      ['create_sales', 'Create sales orders', 'sales'],
      ['manage_sales', 'Full sales management', 'sales'],
      ['view_reports', 'View reports and analytics', 'reports'],
      ['manage_users', 'Manage user accounts', 'users'],
      ['admin_access', 'Full administrative access', 'admin']
    ];

    for (const [name, desc, module] of permissions) {
      await connection.execute(
        'INSERT IGNORE INTO permissions (permission_name, description, module) VALUES (?, ?, ?)',
        [name, desc, module]
      );
    }
    console.log('✅ Permissions inserted');

    // Get all institutions
    const [institutions] = await connection.execute('SELECT institution_id FROM institution_info');
    
    for (const institution of institutions) {
      const institutionId = institution.institution_id;
      
      // Create default roles for each institution
      const roles = [
        ['Company Admin', 'Full access to all features'],
        ['Inventory Manager', 'Manage products and inventory'],
        ['Sales Manager', 'Manage sales and view reports'],
        ['Product Manager', 'Manage products only'],
        ['Sales Representative', 'Create sales orders only'],
        ['Viewer', 'View-only access']
      ];

      const roleIds = [];
      for (const [roleName, description] of roles) {
        try {
          const [result] = await connection.execute(
            'INSERT INTO roles (role_name, description, institution_id) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE role_id=LAST_INSERT_ID(role_id)',
            [roleName, description, institutionId]
          );
          roleIds.push(result.insertId);
        } catch (error) {
          // Get existing role ID
          const [existing] = await connection.execute(
            'SELECT role_id FROM roles WHERE role_name = ? AND institution_id = ?',
            [roleName, institutionId]
          );
          if (existing.length > 0) {
            roleIds.push(existing[0].role_id);
          }
        }
      }

      // Assign permissions to roles
      if (roleIds.length >= 6) {
        // Company Admin - all permissions
        const [allPermissions] = await connection.execute('SELECT permission_id FROM permissions');
        for (const perm of allPermissions) {
          await connection.execute(
            'INSERT IGNORE INTO role_permissions (role_id, permission_id) VALUES (?, ?)',
            [roleIds[0], perm.permission_id]
          );
        }

        // Inventory Manager
        const invPermissions = ['view_products', 'manage_products', 'view_inventory', 'manage_inventory', 'manage_stock', 'view_reports'];
        for (const permName of invPermissions) {
          const [perm] = await connection.execute('SELECT permission_id FROM permissions WHERE permission_name = ?', [permName]);
          if (perm.length > 0) {
            await connection.execute(
              'INSERT IGNORE INTO role_permissions (role_id, permission_id) VALUES (?, ?)',
              [roleIds[1], perm[0].permission_id]
            );
          }
        }

        // Sales Manager
        const salesMgrPermissions = ['view_products', 'view_inventory', 'view_sales', 'manage_sales', 'view_reports'];
        for (const permName of salesMgrPermissions) {
          const [perm] = await connection.execute('SELECT permission_id FROM permissions WHERE permission_name = ?', [permName]);
          if (perm.length > 0) {
            await connection.execute(
              'INSERT IGNORE INTO role_permissions (role_id, permission_id) VALUES (?, ?)',
              [roleIds[2], perm[0].permission_id]
            );
          }
        }

        // Product Manager
        const prodMgrPermissions = ['view_products', 'manage_products'];
        for (const permName of prodMgrPermissions) {
          const [perm] = await connection.execute('SELECT permission_id FROM permissions WHERE permission_name = ?', [permName]);
          if (perm.length > 0) {
            await connection.execute(
              'INSERT IGNORE INTO role_permissions (role_id, permission_id) VALUES (?, ?)',
              [roleIds[3], perm[0].permission_id]
            );
          }
        }

        // Sales Representative
        const salesRepPermissions = ['view_products', 'view_inventory', 'create_sales'];
        for (const permName of salesRepPermissions) {
          const [perm] = await connection.execute('SELECT permission_id FROM permissions WHERE permission_name = ?', [permName]);
          if (perm.length > 0) {
            await connection.execute(
              'INSERT IGNORE INTO role_permissions (role_id, permission_id) VALUES (?, ?)',
              [roleIds[4], perm[0].permission_id]
            );
          }
        }

        // Viewer
        const viewerPermissions = ['view_products', 'view_inventory', 'view_sales', 'view_reports'];
        for (const permName of viewerPermissions) {
          const [perm] = await connection.execute('SELECT permission_id FROM permissions WHERE permission_name = ?', [permName]);
          if (perm.length > 0) {
            await connection.execute(
              'INSERT IGNORE INTO role_permissions (role_id, permission_id) VALUES (?, ?)',
              [roleIds[5], perm[0].permission_id]
            );
          }
        }
      }

      // Update admin users to have Company Admin role
      await connection.execute(
        'UPDATE user_info SET role_id = ? WHERE user_type = "admin" AND institution_id = ?',
        [roleIds[0], institutionId]
      );
    }

    console.log('✅ Database setup completed successfully!');
    await connection.end();
  } catch (error) {
    console.error('Setup failed:', error);
  }
}

setupDatabase();