const mysql = require('mysql2/promise');
require('dotenv').config();

async function testUserSystem() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      ssl: process.env.DB_SSL === 'true' ? {
        rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== 'false'
      } : false
    });

    console.log('🔍 Testing User System...\n');

    // Check if all tables exist
    const [tables] = await connection.execute("SHOW TABLES");
    const tableNames = tables.map(t => Object.values(t)[0]);
    
    console.log('📋 Available tables:', tableNames.join(', '));
    
    const requiredTables = ['user_info', 'roles', 'permissions', 'role_permissions'];
    const missingTables = requiredTables.filter(t => !tableNames.includes(t));
    
    if (missingTables.length > 0) {
      console.log('❌ Missing tables:', missingTables.join(', '));
      return;
    }
    
    console.log('✅ All required tables exist\n');

    // Check users
    const [users] = await connection.execute(`
      SELECT u.login_id, u.user_type, r.role_name 
      FROM user_info u 
      LEFT JOIN roles r ON u.role_id = r.role_id
    `);
    
    console.log('👥 Current users:');
    users.forEach(user => {
      console.log(`  - ${user.login_id} (${user.user_type}) - Role: ${user.role_name || 'No role'}`);
    });
    
    // Check roles
    const [roles] = await connection.execute('SELECT role_name, description FROM roles');
    console.log('\n🎭 Available roles:');
    roles.forEach(role => {
      console.log(`  - ${role.role_name}: ${role.description}`);
    });

    console.log('\n✅ System is ready!');
    console.log('\n📝 Next steps:');
    console.log('1. Start backend: cd backend && npm run dev');
    console.log('2. Start frontend: cd frontend && npm start');
    console.log('3. Login with existing admin or register new user');
    console.log('4. All registered users will be admins');
    console.log('5. Admins can create users with different roles');
    console.log('6. All users login from the same login page');

    await connection.end();
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testUserSystem();