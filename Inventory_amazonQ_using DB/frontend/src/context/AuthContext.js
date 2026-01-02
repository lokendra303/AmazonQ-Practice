import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (token && storedUser && storedUser !== 'undefined') {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        setToken(null);
      }
    }
    setLoading(false);
  }, [token]);

  const login = (userData, authToken) => {
    if (userData && authToken) {
      localStorage.setItem('token', authToken);
      localStorage.setItem('user', JSON.stringify(userData));
      setToken(authToken);
      setUser(userData);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const hasPermission = (permission) => {
    if (!user) return false;
    // Admin users have all permissions
    if (user.userType === 'admin' || user.user_type === 'admin') return true;
    if (!user.permissions) return false;
    return user.permissions.includes(permission) || user.permissions.includes('all');
  };

  const hasAnyPermission = (permissions) => {
    if (!user) return false;
    // Admin users have all permissions
    if (user.userType === 'admin' || user.user_type === 'admin') return true;
    if (!user.permissions) return false;
    return permissions.some(permission => hasPermission(permission)) || user.permissions.includes('all');
  };

  const value = {
    user,
    token,
    login,
    logout,
    hasPermission,
    hasAnyPermission,
    isAuthenticated: !!token
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};