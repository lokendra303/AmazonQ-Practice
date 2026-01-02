const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function setupRoleBasedSystem() {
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

    // Read and execute role-based schema
    const schemaPath = path.join(__dirname, 'role_based_schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    // Split by semicolon and execute each statement
    const statements = schema.split(';').filter(stmt => stmt.trim());
    
    for (const statement of statements) {
      if (statement.trim()) {
        try {
          await connection.execute(statement);
          console.log('Executed:', statement.substring(0, 50) + '...');
        } catch (error) {
          if (!error.message.includes('already exists') && !error.message.includes('Duplicate')) {
            console.error('Error executing statement:', error.message);
          }
        }
      }
    }

    console.log('Role-based system setup completed successfully!');
    await connection.end();
  } catch (error) {
    console.error('Setup failed:', error);
  }
}

setupRoleBasedSystem();