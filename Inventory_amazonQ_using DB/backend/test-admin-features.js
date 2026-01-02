const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

const testAdminFeatures = async () => {
  try {
    console.log('🔐 Testing admin login...');
    
    // Login as admin
    const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
      login_id: 'admin',
      password: 'admin123'
    });
    
    const token = loginResponse.data.token;
    const headers = { Authorization: `Bearer ${token}` };
    
    console.log('✅ Admin login successful');
    
    // Create a test user
    console.log('\n👤 Creating test user...');
    const createUserResponse = await axios.post(`${BASE_URL}/users/create`, {
      login_id: 'testuser2',
      password: 'password123',
      display_name: 'Test User 2',
      first_name: 'Test',
      last_name: 'User',
      user_type: 'employee'
    }, { headers });
    
    const testUserId = createUserResponse.data.user.id;
    console.log('✅ Test user created with ID:', testUserId);
    
    // Get all users
    console.log('\n📋 Getting all users...');
    const usersResponse = await axios.get(`${BASE_URL}/users/all`, { headers });
    console.log('✅ Users retrieved:', usersResponse.data.length);
    
    // Toggle user status (deactivate)
    console.log('\n🔄 Toggling user status (deactivate)...');
    const toggleResponse1 = await axios.patch(`${BASE_URL}/users/${testUserId}/toggle-status`, {}, { headers });
    console.log('✅ User status toggled to:', toggleResponse1.data.user.status);
    
    // Toggle user status (activate)
    console.log('\n🔄 Toggling user status (activate)...');
    const toggleResponse2 = await axios.patch(`${BASE_URL}/users/${testUserId}/toggle-status`, {}, { headers });
    console.log('✅ User status toggled to:', toggleResponse2.data.user.status);
    
    // Delete user
    console.log('\n🗑️ Deleting test user...');
    const deleteResponse = await axios.delete(`${BASE_URL}/users/${testUserId}`, { headers });
    console.log('✅ User deleted:', deleteResponse.data.message);
    
    // Verify user is deleted
    console.log('\n📋 Verifying user deletion...');
    const finalUsersResponse = await axios.get(`${BASE_URL}/users/all`, { headers });
    const deletedUser = finalUsersResponse.data.find(user => user.id === testUserId);
    console.log('✅ User deletion verified:', deletedUser ? 'FAILED - User still exists' : 'SUCCESS - User deleted');
    
    console.log('\n🎉 All admin features tested successfully!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
};

testAdminFeatures();