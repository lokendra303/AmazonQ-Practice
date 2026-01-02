import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Variants from './pages/Variants';
import Stock from './pages/Stock';
import Sales from './pages/Sales';
import Analytics from './pages/Analytics';
import UserManagement from './pages/UserManagement';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Layout>{children}</Layout> : <Navigate to="/login" />;
};

const AdminRoute = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  const isAdmin = user?.userType === 'admin' || user?.user_type === 'admin';
  return isAuthenticated && isAdmin ? <Layout>{children}</Layout> : <Navigate to="/" />;
};

const PermissionRoute = ({ children, permissions = [] }) => {
  const { isAuthenticated, user, hasAnyPermission } = useAuth();
  const isAdmin = user?.userType === 'admin' || user?.user_type === 'admin';
  return isAuthenticated && (isAdmin || hasAnyPermission(permissions)) ? <Layout>{children}</Layout> : <Navigate to="/" />;
};

const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return !isAuthenticated ? children : <Navigate to="/" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/products" element={<PermissionRoute permissions={['view_products', 'manage_products']}><Products /></PermissionRoute>} />
          <Route path="/variants" element={<PermissionRoute permissions={['view_products', 'manage_products']}><Variants /></PermissionRoute>} />
          <Route path="/stock" element={<PermissionRoute permissions={['view_inventory', 'manage_inventory']}><Stock /></PermissionRoute>} />
          <Route path="/sales" element={<PermissionRoute permissions={['view_sales', 'create_sales', 'manage_sales']}><Sales /></PermissionRoute>} />
          <Route path="/analytics" element={<PermissionRoute permissions={['view_reports']}><Analytics /></PermissionRoute>} />
          <Route path="/users" element={<AdminRoute><UserManagement /></AdminRoute>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;