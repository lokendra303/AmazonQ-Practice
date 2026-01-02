# Admin User Creation Guide

## Prerequisites
1. Ensure database is set up with roles and permissions:
   ```bash
   cd backend
   node setup-complete-db.js
   ```

2. Start the backend server:
   ```bash
   cd backend
   npm run dev
   ```

3. Start the frontend:
   ```bash
   cd frontend
   npm start
   ```

## Creating Users as Admin

### 1. Login as Admin
- Use default admin credentials or your admin account
- Default: username: `admin`, password: `admin123`

### 2. Navigate to User Management
- Click on "User Management" (👥) in the sidebar
- Only visible to admin users

### 3. Create New User
- Click "Add New User" button
- Fill in the form:
  - **Username**: john_doe
  - **Password**: password123
  - **Display Name**: John Doe
  - **First Name**: John
  - **Last Name**: Doe
  - **Role**: Select appropriate role

### 4. Available Roles
- **Company Admin**: Full system access
- **Inventory Manager**: Manage products and inventory
- **Sales Manager**: Manage sales and view reports
- **Product Manager**: Manage products only
- **Sales Representative**: Create sales orders
- **Viewer**: Read-only access

### 5. User Login
- New user can login with their username/password
- They will see only the features their role allows

## Role Permissions Matrix

| Feature | Admin | Inv Mgr | Sales Mgr | Prod Mgr | Sales Rep | Viewer |
|---------|-------|---------|-----------|----------|-----------|--------|
| Products (View) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Products (Manage) | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ |
| Inventory (View) | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ |
| Inventory (Manage) | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Sales (View) | ✅ | ❌ | ✅ | ❌ | ❌ | ✅ |
| Sales (Create) | ✅ | ❌ | ✅ | ❌ | ✅ | ❌ |
| Sales (Manage) | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ |
| Reports | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ |
| User Management | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |

## Testing the System
1. Create a user with "Sales Representative" role
2. Logout and login as that user
3. Verify they can only see: Home, Items, Inventory, Sales
4. Verify they cannot see: Reports, User Management
5. Test that they can create sales but not manage products