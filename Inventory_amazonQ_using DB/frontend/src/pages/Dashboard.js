import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, token } = useAuth();
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    // Try to get user from localStorage directly if AuthContext fails
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    
    console.log('AuthContext user:', user);
    console.log('AuthContext token:', token);
    console.log('localStorage user:', storedUser);
    console.log('localStorage token:', storedToken);
    
    if (user) {
      setUserInfo(user);
    } else if (storedUser && storedUser !== 'undefined') {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUserInfo(parsedUser);
        console.log('Using localStorage user:', parsedUser);
      } catch (error) {
        console.error('Error parsing stored user:', error);
      }
    }
  }, [user, token]);

  const getUserName = () => {
    const currentUser = userInfo || user;
    console.log('Current user for name:', currentUser);
    
    if (!currentUser) {
      return 'User';
    }
    
    const name = currentUser.displayName || currentUser.firstName || currentUser.loginId;
    console.log('Resolved name:', name);
    return name || 'User';
  };

  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      {/* Header Section */}
      <div style={{ backgroundColor: 'white', borderBottom: '1px solid #e0e0e0', padding: '20px 30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#333' }}>Hello, {getUserName()}</h2>
            <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '14px' }}>Inventory Management</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span style={{ fontSize: '12px', color: '#666' }}>Inventory Management Helpline: <strong>1800572667</strong></span>
            <button style={{
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '4px',
              fontSize: '14px',
              cursor: 'pointer'
            }}>
              + Quick Create
            </button>
          </div>
        </div>
        
        {/* Tabs */}
        <div style={{ display: 'flex', gap: '30px' }}>
          {['Dashboard', 'Getting Started', 'Recent Updates'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: 'none',
                border: 'none',
                padding: '10px 0',
                fontSize: '14px',
                color: activeTab === tab ? '#007bff' : '#666',
                borderBottom: activeTab === tab ? '2px solid #007bff' : '2px solid transparent',
                cursor: 'pointer'
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: '40px 30px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: '600', color: '#333', marginBottom: '10px' }}>Welcome to Inventory Management</h1>
          <p style={{ fontSize: '16px', color: '#666', marginBottom: '30px' }}>The easy-to-use inventory software that you can set up in no time!</p>
        </div>

        <div style={{ display: 'flex', gap: '40px', maxWidth: '1200px', margin: '0 auto' }}>
          {/* Video Section */}
          <div style={{ flex: '0 0 400px' }}>
            <div style={{
              backgroundColor: '#fff3cd',
              borderRadius: '8px',
              padding: '60px 40px',
              textAlign: 'center',
              position: 'relative',
              minHeight: '250px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>📊</div>
              <h3 style={{ color: '#856404', fontSize: '18px', marginBottom: '10px' }}>INVENTORY</h3>
              <h2 style={{ color: '#856404', fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>OVERVIEW</h2>
              <div style={{
                position: 'absolute',
                bottom: '20px',
                right: '20px',
                backgroundColor: 'rgba(0,0,0,0.7)',
                color: 'white',
                padding: '4px 8px',
                borderRadius: '4px',
                fontSize: '12px'
              }}>
                49:57
              </div>
            </div>
          </div>

          {/* Getting Started Section */}
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#333', marginBottom: '15px' }}>Getting Started with Inventory Management</h3>
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '30px', lineHeight: '1.5' }}>
              Watch this short overview video to get a head-start on everything Inventory Management has to offer to manage your business finance
            </p>
            
            <div style={{ backgroundColor: '#e7f3ff', padding: '15px', borderRadius: '6px', marginBottom: '30px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ color: '#007bff', fontSize: '16px' }}>📹</span>
                <span style={{ fontSize: '14px', color: '#333' }}>
                  <strong>Live Webinar:</strong> Need help getting started with Inventory Management? Register for one of our live webinars. 
                  <a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>View Live Webinar</a>
                </span>
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#333', margin: 0 }}>Let's get you up and running</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button style={{
                    backgroundColor: 'transparent',
                    border: '1px solid #007bff',
                    color: '#007bff',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}>
                    Mark as Completed
                  </button>
                  <span style={{ fontSize: '14px', color: '#28a745', fontWeight: '600' }}>0% Completed</span>
                </div>
              </div>
              
              <div style={{ backgroundColor: '#e9ecef', height: '6px', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ backgroundColor: '#28a745', height: '100%', width: '0%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;