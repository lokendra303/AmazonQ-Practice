-- Add created_by column to track which admin created each user
ALTER TABLE user_info ADD COLUMN created_by INT NULL;

-- Add foreign key constraint
ALTER TABLE user_info ADD CONSTRAINT fk_user_created_by 
FOREIGN KEY (created_by) REFERENCES user_info(user_id) ON DELETE SET NULL;