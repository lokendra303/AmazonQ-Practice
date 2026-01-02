-- Add roles and permissions tables to existing schema

-- Roles Table
CREATE TABLE roles (
    role_id INT PRIMARY KEY AUTO_INCREMENT,
    role_name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    institution_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (institution_id) REFERENCES institution_info(institution_id)
);

-- Permissions Table
CREATE TABLE permissions (
    permission_id INT PRIMARY KEY AUTO_INCREMENT,
    permission_name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    module VARCHAR(50) -- products, inventory, sales, reports, users
);

-- Role Permissions Table
CREATE TABLE role_permissions (
    role_id INT,
    permission_id INT,
    PRIMARY KEY (role_id, permission_id),
    FOREIGN KEY (role_id) REFERENCES roles(role_id) ON DELETE CASCADE,
    FOREIGN KEY (permission_id) REFERENCES permissions(permission_id) ON DELETE CASCADE
);

-- Update user_info table to include role_id
ALTER TABLE user_info ADD COLUMN role_id INT;
ALTER TABLE user_info ADD FOREIGN KEY (role_id) REFERENCES roles(role_id);

-- Insert default permissions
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
('manage_roles', 'Manage roles and permissions', 'users');

-- Insert default roles for each institution
INSERT INTO roles (role_name, description, institution_id) VALUES
('Company Admin', 'Full access to all features', 1),
('Inventory Manager', 'Manage products and inventory', 1),
('Sales Manager', 'Manage sales and view reports', 1),
('Product Manager', 'Manage products only', 1),
('Sales Representative', 'Create sales orders only', 1),
('Viewer', 'View-only access', 1);

-- Assign permissions to roles
-- Company Admin (all permissions)
INSERT INTO role_permissions (role_id, permission_id) 
SELECT 1, permission_id FROM permissions;

-- Inventory Manager
INSERT INTO role_permissions (role_id, permission_id) VALUES
(2, 1), (2, 2), (2, 3), (2, 4), -- products
(2, 5), (2, 6), -- inventory
(2, 9); -- reports

-- Sales Manager
INSERT INTO role_permissions (role_id, permission_id) VALUES
(3, 1), (3, 5), -- view products and inventory
(3, 7), (3, 8), -- sales
(3, 9); -- reports

-- Product Manager
INSERT INTO role_permissions (role_id, permission_id) VALUES
(4, 1), (4, 2), (4, 3), (4, 4); -- products only

-- Sales Representative
INSERT INTO role_permissions (role_id, permission_id) VALUES
(5, 1), (5, 5), -- view products and inventory
(5, 8); -- create sales

-- Viewer
INSERT INTO role_permissions (role_id, permission_id) VALUES
(6, 1), (6, 5), (6, 7), (6, 9); -- view only

-- Update existing admin user with Company Admin role
UPDATE user_info SET role_id = 1 WHERE login_id = 'admin';