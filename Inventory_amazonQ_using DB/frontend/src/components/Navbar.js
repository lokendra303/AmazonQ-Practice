import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { productAPI } from '../services/api';
import EditProfile from './EditProfile';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [lowStockProducts, setLowStockProducts] = useState([]);

  useEffect(() => {
    fetchLowStockProducts();
    
    // Close dropdowns when clicking outside
    const handleClickOutside = (event) => {
      if (!event.target.closest('.dropdown-container')) {
        setShowProfile(false);
        setShowNotifications(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchLowStockProducts = async () => {
    try {
      const response = await productAPI.getAll();
      const lowStock = response.data.filter(product => 
        product.current_stock <= product.min_stock_level
      );
      setLowStockProducts(lowStock);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  return (
    <div style={{ 
      backgroundColor: 'white', 
      padding: '1rem 2rem', 
      borderBottom: '1px solid #dee2e6',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'relative'
    }}>
      <h2 style={{ margin: 0, color: '#333' }}>Inventory Management System</h2>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* Notifications */}
        <div className="dropdown-container" style={{ position: 'relative' }}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
              position: 'relative',
              padding: '0.5rem'
            }}
          >
            🔔
            {lowStockProducts.length > 0 && (
              <span style={{
                position: 'absolute',
                top: '0',
                right: '0',
                backgroundColor: '#dc3545',
                color: 'white',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {lowStockProducts.length}
              </span>
            )}
          </button>
          
          {showNotifications && (
            <div style={{
              position: 'absolute',
              top: '100%',
              right: '0',
              backgroundColor: 'white',
              border: '1px solid #ddd',
              borderRadius: '8px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              width: '300px',
              maxHeight: '400px',
              overflowY: 'auto',
              zIndex: 1000
            }}>
              <div style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
                <h4 style={{ margin: 0, color: '#333' }}>Low Stock Alerts</h4>
              </div>
              {lowStockProducts.length === 0 ? (
                <div style={{ padding: '1rem', textAlign: 'center', color: '#666' }}>
                  No low stock alerts
                </div>
              ) : (
                lowStockProducts.map(product => (
                  <div key={product.product_id} style={{ 
                    padding: '0.75rem 1rem', 
                    borderBottom: '1px solid #eee',
                    backgroundColor: '#fff3cd'
                  }}>
                    <div style={{ fontWeight: 'bold', color: '#856404' }}>
                      {product.product_name}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#666' }}>
                      Current: {product.current_stock} | Min: {product.min_stock_level}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="dropdown-container" style={{ position: 'relative' }}>
          <button
            onClick={() => setShowProfile(!showProfile)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'none',
              border: '1px solid #ddd',
              borderRadius: '25px',
              padding: '0.5rem 1rem',
              cursor: 'pointer'
            }}
          >
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: '#007bff',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold'
            }}>
              {user?.display_name?.charAt(0) || user?.login_id?.charAt(0) || 'U'}
            </div>
            <span style={{ color: '#333' }}>
              {user?.display_name || user?.login_id}
            </span>
            <span style={{ fontSize: '0.8rem', color: '#666' }}>▼</span>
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
              zIndex: 1000
            }}>
              <div style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
                <div style={{ fontWeight: 'bold', color: '#333' }}>
                  {user?.display_name || user?.login_id}
                </div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>
                  {user?.roleName || user?.user_type}
                </div>
                {user?.permissions && user.permissions.length > 0 && (
                  <div style={{ fontSize: '0.8rem', color: '#888', marginTop: '0.25rem' }}>
                    {user.permissions.slice(0, 2).join(', ')}
                    {user.permissions.length > 2 && '...'}
                  </div>
                )}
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
                  borderBottom: '1px solid #eee'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#f8f9fa'}
                onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                Edit Profile
              </button>
              <button
                onClick={logout}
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
      </div>
      
      <EditProfile 
        isOpen={showEditProfile} 
        onClose={() => setShowEditProfile(false)} 
      />
    </div>
  );
};

export default Navbar;