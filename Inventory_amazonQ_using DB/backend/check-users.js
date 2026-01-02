const db = require('./config/mysql');

const checkUsers = async () => {
  try {
    console.log('Checking all users in database...\n');
    
    const [users] = await db.execute(`
      SELECT user_id, login_id, display_name, user_type, status, institution_id, created_at
      FROM user_info 
      ORDER BY created_at DESC
    `);
    
    if (users.length === 0) {
      console.log('No users found in database');
    } else {
      console.log('Found users:');
      users.forEach(user => {
        console.log(`ID: ${user.user_id}, Login: ${user.login_id}, Name: ${user.display_name}, Type: ${user.user_type}, Status: ${user.status}, Institution: ${user.institution_id}`);
      });
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

checkUsers();