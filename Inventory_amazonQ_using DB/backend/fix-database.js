const mysql = require('mysql2/promise');
require('dotenv').config();

async function fixDatabase() {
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

    console.log('Connected to database');

    // Check if role_id column exists
    const [columns] = await connection.execute(
      "SHOW COLUMNS FROM user_info LIKE 'role_id'"
    );

    if (columns.length === 0) {
      console.log('Adding role_id column to user_info table...');
      await connection.execute('ALTER TABLE user_info ADD COLUMN role_id INT');
      console.log('✅ role_id column added');
    }

    // Get first institution and first role for admin users
    const [institutions] = await connection.execute('SELECT institution_id FROM institution_info LIMIT 1');
    if (institutions.length > 0) {
      const institutionId = institutions[0].institution_id;
      
      // Get Company Admin role
      const [adminRoles] = await connection.execute(
        'SELECT role_id FROM roles WHERE role_name = "Company Admin" AND institution_id = ? LIMIT 1',
        [institutionId]
      );
      
      if (adminRoles.length > 0) {
        const adminRoleId = adminRoles[0].role_id;
        
        // Update admin users
        await connection.execute(
          'UPDATE user_info SET role_id = ? WHERE user_type = "admin" AND institution_id = ?',
          [adminRoleId, institutionId]
        );
        console.log('✅ Admin users updated with Company Admin role');
      }
    }

    console.log('✅ Database fix completed successfully!');
    await connection.end();
  } catch (error) {
    console.error('Fix failed:', error);
  }
}

fixDatabase();