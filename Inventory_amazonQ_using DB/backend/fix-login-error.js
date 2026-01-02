const mysql = require('mysql2/promise');
require('dotenv').config();

async function fixLoginError() {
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
    } else {
      console.log('✅ role_id column already exists');
    }

    await connection.end();
    console.log('Database fix completed successfully!');
  } catch (error) {
    console.error('Fix failed:', error);
  }
}

fixLoginError();