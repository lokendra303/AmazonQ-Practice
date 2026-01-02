const db = require('./config/mysql');

const addCreatedByColumn = async () => {
  try {
    console.log('Checking created_by column and foreign key...');
    
    // Check if column already exists
    const [columns] = await db.execute(`
      SELECT COLUMN_NAME 
      FROM INFORMATION_SCHEMA.COLUMNS 
      WHERE TABLE_SCHEMA = 'inventory_db' 
      AND TABLE_NAME = 'user_info' 
      AND COLUMN_NAME = 'created_by'
    `);
    
    if (columns.length === 0) {
      // Add created_by column
      await db.execute('ALTER TABLE user_info ADD COLUMN created_by INT NULL');
      console.log('✅ created_by column added successfully');
    } else {
      console.log('✅ created_by column already exists');
    }
    
    // Check if foreign key constraint exists
    const [constraints] = await db.execute(`
      SELECT CONSTRAINT_NAME 
      FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE 
      WHERE TABLE_SCHEMA = 'inventory_db' 
      AND TABLE_NAME = 'user_info' 
      AND COLUMN_NAME = 'created_by'
      AND CONSTRAINT_NAME = 'fk_user_created_by'
    `);
    
    if (constraints.length === 0) {
      // Add foreign key constraint
      await db.execute(`
        ALTER TABLE user_info 
        ADD CONSTRAINT fk_user_created_by 
        FOREIGN KEY (created_by) REFERENCES user_info(user_id) ON DELETE SET NULL
      `);
      console.log('✅ Foreign key constraint added successfully');
    } else {
      console.log('✅ Foreign key constraint already exists');
    }
    
    console.log('✅ Database setup complete');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

addCreatedByColumn();