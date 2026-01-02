# Role-Based Authorization System

## Overview
The inventory management system now includes a comprehensive role-based authorization system that allows admins to create users and assign specific permissions based on their roles.

## Key Features

### 1. Admin User Management
- **Create Users**: Admins can create new user accounts
- **Assign Roles**: Each user is assigned a specific role with predefined permissions
- **Update Users**: Modify user details and change roles
- **View All Users**: See all users in the organization with their roles and permissions

### 2. Role-Based Permissions
The system includes the following default roles:

#### Company Admin
- **Permissions**: All permissions (full access)
- **Description**: Complete control over the system

#### Inventory Manager
- **Permissions**: Products, Inventory, Reports
- **Description**: Manage products and inventory levels

#### Sales Manager
- **Permissions**: Sales, Reports, View Products
- **Description**: Manage sales operations and view reports

#### Product Manager
- **Permissions**: Products only
- **Description**: Manage product catalog

#### Sales Representative
- **Permissions**: Create Sales, View Products
- **Description**: Create sales orders and view product information

#### Viewer
- **Permissions**: View-only access
- **Description**: Read-only access to system data

### 3. Permission-Based Access Control

#### Backend Permissions
- `view_products` - View products and inventory items
- `manage_products` - Create, edit, and delete products
- `view_inventory` - View inventory levels and stock
- `manage_inventory` - Add and remove stock, manage inventory
- `manage_stock` - Add and remove stock
- `view_sales` - View sales data and transactions
- `create_sales` - Create new sales orders
- `manage_sales` - Full sales management access
- `view_reports` - View analytics and reports
- `manage_users` - Create and manage user accounts
- `admin_access` - Full administrative access

#### Frontend Features
- **Dynamic Navigation**: Menu items show/hide based on user permissions
- **Route Protection**: Pages are protected based on required permissions
- **UI Elements**: Buttons and features are conditionally displayed

## Implementation Details

### Backend Changes

#### 1. Enhanced Middleware
- `roleAuth.js` - New middleware for permission-based access control
- Supports checking multiple permissions
- Fallback to admin access for backward compatibility

#### 2. Updated Routes
- **Products**: View (all users), Manage (product/inventory managers)
- **Stock**: View (all users), Manage (inventory managers)
- **Sales**: Create (sales reps+), View/Manage (sales managers+)
- **Users**: Admin only

#### 3. Database Structure
- `permissions` table with predefined permissions
- `role_permissions` junction table linking roles to permissions
- Enhanced user authentication with permission loading

### Frontend Changes

#### 1. Enhanced AuthContext
- `hasPermission(permission)` - Check single permission
- `hasAnyPermission(permissions)` - Check multiple permissions
- Automatic admin access for all permissions

#### 2. Permission-Based Routing
- `PermissionRoute` component for granular access control
- Dynamic route protection based on user permissions

#### 3. Conditional UI
- Navigation menu items filtered by permissions
- User profile shows role and permissions
- Feature buttons/sections hidden based on access level

## Setup Instructions

### 1. Database Setup
Run the permissions setup script:
```bash
cd backend
node setup-permissions.js
```

### 2. Create Default Admin
The system automatically creates a Company Admin role when a new institution is created during user registration.

### 3. User Management
1. Login as admin
2. Navigate to User Management
3. Click "Add New User"
4. Fill in user details and select appropriate role
5. User can now login with assigned permissions

## Usage Examples

### Creating a Sales Representative
1. Admin logs in
2. Goes to User Management
3. Creates user with "Sales Representative" role
4. User can now:
   - View products
   - Create sales orders
   - Cannot manage inventory or view reports

### Creating an Inventory Manager
1. Admin creates user with "Inventory Manager" role
2. User can now:
   - View and manage products
   - Add/remove stock
   - View inventory reports
   - Cannot manage sales or users

## Security Features

1. **JWT Token Authentication**: Secure token-based authentication
2. **Permission Validation**: Server-side permission checking on all routes
3. **Role Isolation**: Users can only access features within their role
4. **Admin Controls**: Only admins can create/modify users and roles
5. **Session Management**: Proper login/logout with token cleanup

## API Endpoints

### User Management (Admin Only)
- `POST /api/users/create` - Create new user
- `GET /api/users/all` - Get all users
- `GET /api/users/roles` - Get available roles
- `PUT /api/users/:id` - Update user

### Protected Endpoints
All API endpoints now check for appropriate permissions before allowing access.

## Future Enhancements

1. **Custom Roles**: Allow admins to create custom roles with specific permission combinations
2. **Permission Groups**: Group related permissions for easier management
3. **Audit Logging**: Track user actions and permission changes
4. **Multi-tenant Support**: Separate permissions per organization
5. **Advanced Reporting**: User activity and permission usage reports