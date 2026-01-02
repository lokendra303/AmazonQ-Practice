import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { productAPI } from '../services/api';
import EditProfile from './EditProfile';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  const { user, logout, hasPermission, hasAnyPermission } = useAuth();
  const [showProfile, setShowProfile] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.profile-dropdown')) {
        setShowProfile(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems = [
    { name: 'Home', path: '/', icon: '🏠', show: true },
    { 
      name: 'Items', 
      path: '/products', 
      icon: '📦', 
      show: user?.userType === 'admin' || user?.user_type === 'admin' || hasAnyPermission(['view_products', 'manage_products']) 
    },
    { 
      name: 'Inventory', 
      path: '/stock', 
      icon: '📊', 
      show: user?.userType === 'admin' || user?.user_type === 'admin' || hasAnyPermission(['view_inventory', 'manage_inventory']) 
    },
    { 
      name: 'Sales', 
      path: '/sales', 
      icon: '💰', 
      show: user?.userType === 'admin' || user?.user_type === 'admin' || hasAnyPermission(['view_sales', 'create_sales', 'manage_sales']) 
    },
    { 
      name: 'Purchases', 
      path: '/variants', 
      icon: '🛒', 
      show: user?.userType === 'admin' || user?.user_type === 'admin' || hasAnyPermission(['view_products', 'manage_products']) 
    },
    { 
      name: 'Reports', 
      path: '/analytics', 
      icon: '📈', 
      show: user?.userType === 'admin' || user?.user_type === 'admin' || hasPermission('view_reports') 
    },
    { 
      name: 'User Management', 
      path: '/users', 
      icon: '👥', 
      show: user?.userType === 'admin' || user?.user_type === 'admin'
    }
  ].filter(item => item.show);

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <div style={{ 
        width: '220px', 
        backgroundColor: '#f8f9fa', 
        borderRight: '1px solid #e0e0e0',
        display: 'flex', 
        flexDirection: 'column',
        position: 'fixed',
        height: '100vh',
        zIndex: 1000
      }}>
        {/* Logo/Header */}
        <div style={{ 
          padding: '20px 15px', 
          borderBottom: '1px solid #e0e0e0',
          backgroundColor: '#343a40'
        }}>
          <h2 style={{ 
            margin: 0, 
            color: 'white', 
            fontSize: '18px', 
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            📋 Inventory
          </h2>
        </div>

        {/* Navigation */}
        <nav style={{ padding: '10px 0', flex: 1 }}>
          {navItems.map((item) => (
            <a
              key={item.path}
              href={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 20px',
                color: window.location.pathname === item.path ? '#007bff' : '#333',
                textDecoration: 'none',
                fontSize: '14px',
                backgroundColor: window.location.pathname === item.path ? '#e7f3ff' : 'transparent',
                borderRight: window.location.pathname === item.path ? '3px solid #007bff' : '3px solid transparent',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => {
                if (window.location.pathname !== item.path) {
                  e.target.style.backgroundColor = '#f0f0f0';
                }
              }}
              onMouseOut={(e) => {
                if (window.location.pathname !== item.path) {
                  e.target.style.backgroundColor = 'transparent';
                }
              }}
            >
              <span style={{ fontSize: '16px' }}>{item.icon}</span>
              {item.name}
            </a>
          ))}
        </nav>

        {/* Apps Section */}
        <div style={{ padding: '15px 20px', borderTop: '1px solid #e0e0e0' }}>
          <h4 style={{ 
            margin: '0 0 10px 0', 
            fontSize: '12px', 
            color: '#666', 
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            APPS
          </h4>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 0',
            fontSize: '14px',
            color: '#333'
          }}>
            <span>💳</span>
            <span>Payments</span>
          </div>
        </div>

        {/* Configure Features */}
        <div style={{ padding: '15px 20px', borderTop: '1px solid #e0e0e0' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px',
            color: '#007bff',
            cursor: 'pointer'
          }}>
            <span>⚙️</span>
            <span>Configure Features</span>
            <span style={{ marginLeft: 'auto' }}>›</span>
          </div>
        </div>

        {/* Bottom Section */}
        <div style={{ padding: '15px 20px', borderTop: '1px solid #e0e0e0' }}>
          <div style={{
            backgroundColor: '#007bff',
            color: 'white',
            padding: '8px 12px',
            borderRadius: '6px',
            textAlign: 'center',
            fontSize: '12px',
            marginBottom: '10px'
          }}>
            🎯 TAKE A LIVE PRODUCT TOUR
          </div>
          <div style={{ fontSize: '12px', color: '#666', textAlign: 'center' }}>
            Welcome, {user?.displayName || user?.display_name || user?.loginId || user?.login_id}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ marginLeft: '220px', flex: 1, backgroundColor: '#f8f9fa' }}>
        {/* Top Navbar */}
        <div style={{
          backgroundColor: '#343a40',
          color: 'white',
          padding: '10px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #495057'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span>🔄</span>
            <div style={{ position: 'relative' }}>
              <input 
                type="text" 
                placeholder="Search in Customers ( / )"
                style={{
                  padding: '6px 12px',
                  borderRadius: '4px',
                  border: '1px solid #6c757d',
                  backgroundColor: '#495057',
                  color: 'white',
                  fontSize: '14px',
                  width: '300px'
                }}
              />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span style={{ fontSize: '12px' }}>Your premi...</span>
            <button style={{
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '4px',
              fontSize: '12px'
            }}>
              Subscribe
            </button>
            <span>Inventory Management ▼</span>
            <span>+</span>
            <span>🔔</span>
            <span>⚙️</span>
            
            {/* Profile Dropdown */}
            <div className="profile-dropdown" style={{ position: 'relative' }}>
              <button
                onClick={() => setShowProfile(!showProfile)}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: '#6c757d',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: 'white'
                }}
              >
                👤
              </button>
              
              {showProfile && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  right: '0',
                  backgroundColor: 'white',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  width: '200px',
                  zIndex: 1000,
                  marginTop: '5px'
                }}>
                  <div style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
                    <div style={{ fontWeight: 'bold', color: '#333' }}>
                      {user?.displayName || user?.display_name || user?.loginId || user?.login_id}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#666' }}>
                      {user?.userType || user?.user_type} user
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setShowEditProfile(true);
                      setShowProfile(false);
                    }}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      background: 'none',
                      border: 'none',
                      textAlign: 'left',
                      cursor: 'pointer',
                      borderBottom: '1px solid #eee',
                      color: '#333'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#f8f9fa'}
                    onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
                  >
                    Edit Profile
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      setShowProfile(false);
                    }}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      background: 'none',
                      border: 'none',
                      textAlign: 'left',
                      cursor: 'pointer',
                      color: '#dc3545'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#f8f9fa'}
                    onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
            
            <span>⋮⋮⋮</span>
          </div>
        </div>
        
        {children}
        
        <EditProfile 
          isOpen={showEditProfile} 
          onClose={() => setShowEditProfile(false)} 
        />
      </div>
    </div>
  );
};

export default Layout;