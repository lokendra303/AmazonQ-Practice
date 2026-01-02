// Test admin login and verify permissions
const testAdminLogin = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ login_id: 'admin', password: 'admin123' })
    });
    
    const data = await response.json();
    console.log('Admin login response:', data);
    
    if (data.token) {
      // Test user management access
      const usersResponse = await fetch('http://localhost:5000/api/users/all', {
        headers: { 'Authorization': `Bearer ${data.token}` }
      });
      
      const usersData = await usersResponse.json();
      console.log('Users data:', usersData);
    }
  } catch (error) {
    console.error('Test failed:', error);
  }
};

// Run in browser console
testAdminLogin();