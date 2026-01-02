const db = require('./config/database');

async function testConnection() {
  try {
    const [rows] = await db.execute('SELECT * FROM user_info WHERE login_id = ?', ['admin']);
    console.log('✅ Database connected successfully');
    console.log('Admin user found:', rows.length > 0 ? 'Yes' : 'No');
    if (rows.length > 0) {
      console.log('Admin user details:', {
        login_id: rows[0].login_id,
        display_name: rows[0].display_name,
        user_type: rows[0].user_type
      });
    }
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
  }
  process.exit();
}

testConnection();