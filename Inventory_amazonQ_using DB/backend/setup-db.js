const mysql = require('mysql2/promise');
require('dotenv').config();

async function setupDatabase() {
  try {
    // Connect without database first
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD
    });

    console.log('✅ MySQL connected');

    // Create database
    await connection.execute('CREATE DATABASE IF NOT EXISTS inventory_db');
    console.log('✅ Database created');

    // Use database
    await connection.execute('USE inventory_db');

    // Create tables
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS institution_info (
        institution_id INT PRIMARY KEY AUTO_INCREMENT,
        institution_name VARCHAR(255) NOT NULL,
        gst_number VARCHAR(25),
        pan_number VARCHAR(25),
        industry VARCHAR(255),
        institution_country VARCHAR(250),
        institution_state VARCHAR(250),
        institution_currency VARCHAR(5),
        institution_language VARCHAR(25),
        institution_timezone VARCHAR(255),
        inventory_start_date DATETIME,
        fiscal_year VARCHAR(255),
        primary_email VARCHAR(255),
        address_id INT
      )
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS address_info (
        address_id INT PRIMARY KEY AUTO_INCREMENT,
        entity_id INT,
        entity_type ENUM('institution', 'user', 'supplier'),
        address_line1 TEXT,
        address_line2 TEXT,
        email VARCHAR(255),
        phone VARCHAR(50)
      )
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS user_info (
        user_id INT PRIMARY KEY AUTO_INCREMENT,
        login_id VARCHAR(255) UNIQUE NOT NULL,
        display_name TEXT,
        first_name TEXT,
        last_name TEXT,
        password VARCHAR(255) NOT NULL,
        user_type ENUM('admin', 'manager', 'employee'),
        user_language VARCHAR(25),
        user_timezone VARCHAR(255),
        user_location VARCHAR(255),
        status ENUM('active', 'inactive'),
        institution_id INT,
        address_id INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS products (
        product_id INT PRIMARY KEY AUTO_INCREMENT,
        product_name VARCHAR(255) NOT NULL,
        sku VARCHAR(100) UNIQUE,
        description TEXT,
        price DECIMAL(10,2),
        category VARCHAR(100),
        unit VARCHAR(50),
        min_stock_level INT,
        is_active TINYINT(1) DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        institution_id INT
      )
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS stock_movements (
        movement_id INT PRIMARY KEY AUTO_INCREMENT,
        movement_type ENUM('in', 'out', 'adjustment'),
        quantity INT NOT NULL,
        current_stock INT,
        reason TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        previous_id INT,
        user_id INT,
        product_id INT
      )
    `);

    console.log('✅ Tables created');

    // Insert default data
    await connection.execute(`
      INSERT IGNORE INTO institution_info (institution_name, institution_country, institution_state, institution_currency) 
      VALUES ('Default Institution', 'India', 'Maharashtra', 'INR')
    `);

    await connection.execute(`
      INSERT IGNORE INTO user_info (login_id, display_name, first_name, last_name, password, user_type, status, institution_id) 
      VALUES ('admin', 'Administrator', 'Admin', 'User', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8qV8o6VtVWRua9aOBRVxrc8b2LG5W6', 'admin', 'active', 1)
    `);

    console.log('✅ Default data inserted');
    console.log('✅ Setup complete! You can now login with admin/admin123');

    await connection.end();
  } catch (error) {
    console.error('❌ Setup failed:', error.message);
  }
}

setupDatabase();