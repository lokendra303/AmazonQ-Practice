CREATE DATABASE IF NOT EXISTS inventory_db;
USE inventory_db;

-- Institution Info Table
CREATE TABLE institution_info (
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
);

-- Address Info Table
CREATE TABLE address_info (
    address_id INT PRIMARY KEY AUTO_INCREMENT,
    entity_id INT,
    entity_type ENUM('institution', 'user', 'supplier'),
    address_line1 TEXT,
    address_line2 TEXT,
    email VARCHAR(255),
    phone VARCHAR(50)
);

-- User Info Table
CREATE TABLE user_info (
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
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (institution_id) REFERENCES institution_info(institution_id),
    FOREIGN KEY (address_id) REFERENCES address_info(address_id)
);

-- Products Table
CREATE TABLE products (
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
    institution_id INT,
    FOREIGN KEY (institution_id) REFERENCES institution_info(institution_id)
);

-- Stock Movements Table
CREATE TABLE stock_movements (
    movement_id INT PRIMARY KEY AUTO_INCREMENT,
    movement_type ENUM('in', 'out', 'adjustment'),
    quantity INT NOT NULL,
    current_stock INT,
    reason TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    previous_id INT,
    user_id INT,
    product_id INT,
    FOREIGN KEY (user_id) REFERENCES user_info(user_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);

-- Add foreign key constraints
ALTER TABLE institution_info ADD FOREIGN KEY (address_id) REFERENCES address_info(address_id);

-- Insert default admin user (password: admin123)
INSERT INTO institution_info (institution_name, institution_country, institution_state, institution_currency) 
VALUES ('Default Institution', 'India', 'Maharashtra', 'INR');

INSERT INTO address_info (entity_id, entity_type, address_line1, email, phone) 
VALUES (1, 'institution', 'Default Address', 'admin@inventory.com', '1234567890');

INSERT INTO user_info (login_id, display_name, first_name, last_name, password, user_type, status, institution_id) 
VALUES ('admin', 'Administrator', 'Admin', 'User', '$2a$10$CwTycUXWue0Thq9StjUM0uJ8qV8o6VtVWRua9aOBRVxrc8b2LG5W6', 'admin', 'active', 1);