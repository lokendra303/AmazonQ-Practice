# Inventory Management System

A full-stack inventory management system built with React.js frontend and Node.js backend with MySQL database.

## Features

- User Authentication (Login/Register)
- Dashboard with analytics and charts
- Product Management (CRUD operations)
- Stock Management (Add/Remove stock)
- Real-time stock level monitoring
- Low stock alerts
- Stock movement history

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create MySQL database:
   ```bash
   mysql -u root -p < database_schema.sql
   ```

4. Configure environment variables:
   - Copy `.env` file and update database credentials
   - Update `DB_PASSWORD` with your MySQL password
   - Update `JWT_SECRET` with a secure secret key

5. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

### Default Login Credentials
- Username: `admin`
- Password: `admin123`

## API Endpoints

### Authentication
- POST `/api/auth/login` - User login
- POST `/api/auth/register` - User registration

### Products
- GET `/api/products` - Get all products
- POST `/api/products` - Create new product
- PUT `/api/products/:id` - Update product
- DELETE `/api/products/:id` - Delete product

### Stock Management
- POST `/api/stock/add` - Add stock
- POST `/api/stock/remove` - Remove stock
- GET `/api/stock/movements` - Get stock movements
- GET `/api/stock/movements/:productId` - Get product movements

## Database Schema

The system uses the following main tables:
- `institution_info` - Institution details
- `user_info` - User accounts and authentication
- `products` - Product catalog
- `stock_movements` - Inventory transactions
- `address_info` - Address information

## Technology Stack

### Backend
- Node.js with Express.js
- MySQL with mysql2 driver
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React.js with functional components
- React Router for navigation
- Axios for API calls
- Recharts for data visualization
- Context API for state management

## Project Structure

```
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   ├── context/
    │   └── App.js
    └── public/
```