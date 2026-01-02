const axios = require('axios');

const testRegistration = async () => {
  try {
    console.log('Testing user registration...');
    
    const userData = {
      login_id: 'testuser',
      password: 'password123',
      display_name: 'Test User',
      first_name: 'Test',
      last_name: 'User',
      company_name: 'Test Company'
    };

    const response = await axios.post('http://localhost:5000/api/auth/register', userData);
    console.log('✅ Registration successful:', response.data);
    
    // Test login with the new user
    console.log('\nTesting login with new user...');
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      login_id: userData.login_id,
      password: userData.password
    });
    console.log('✅ Login successful:', loginResponse.data);
    
  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
};

testRegistration();