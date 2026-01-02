const AppDataSource = require('../config/dataSource');
const UserDTO = require('../dto/UserDTO');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/mysql');

class UserService {
  constructor() {
    this.userRepository = null;
  }

  async initialize() {
    if (!this.userRepository) {
      this.userRepository = AppDataSource.getRepository('User');
    }
  }

  async createUser(userData) {
    const { login_id, password, display_name, first_name, last_name, company_name } = userData;
    
    // Check if user already exists
    const [existingUser] = await db.execute(
      'SELECT user_id FROM user_info WHERE login_id = ?',
      [login_id]
    );
    
    if (existingUser.length > 0) {
      throw new Error('User already exists');
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create institution for new company
    const [institutionResult] = await db.execute(
      'INSERT INTO institution_info (institution_name, institution_country, institution_state, institution_currency) VALUES (?, ?, ?, ?)',
      [company_name || `${display_name || first_name}'s Company`, 'India', 'Maharashtra', 'INR']
    );
    
    const institutionId = institutionResult.insertId;
    
    // Create user as admin
    const [userResult] = await db.execute(
      'INSERT INTO user_info (login_id, display_name, first_name, last_name, password, user_type, status, institution_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [login_id, display_name, first_name, last_name, hashedPassword, 'admin', 'active', institutionId]
    );
    
    const userId = userResult.insertId;
    
    // Get user info
    const [newUser] = await db.execute(`
      SELECT u.user_id as id, u.login_id as loginId, u.display_name as displayName, 
             u.first_name as firstName, u.last_name as lastName, u.user_type as userType,
             u.created_at as createdAt
      FROM user_info u 
      WHERE u.user_id = ?
    `, [userId]);
    
    return newUser[0];
  }

  async authenticateUser(loginId, password) {
    // Get user with basic info
    const [users] = await db.execute(`
      SELECT u.user_id as id, u.login_id as loginId, u.display_name as displayName, 
             u.first_name as firstName, u.last_name as lastName, u.password, 
             u.user_type as userType, u.status, u.institution_id as institutionId
      FROM user_info u 
      WHERE u.login_id = ? AND u.status = 'active'
    `, [loginId]);
    
    if (users.length === 0) {
      throw new Error('User not found');
    }
    
    const user = users[0];
    
    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      throw new Error('Invalid password');
    }
    
    // Set basic permissions for admin users
    user.permissions = user.userType === 'admin' ? ['all'] : [];
    
    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, loginId: user.loginId },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    // Remove password from response
    delete user.password;
    
    return { user, token };
  }

  async getAllUsers(institutionId) {
    try {
      const [users] = await db.execute(`
        SELECT u.user_id as id, u.login_id as loginId, u.display_name as displayName, 
               u.first_name as firstName, u.last_name as lastName, u.user_type as userType,
               u.status, u.created_at as createdAt, u.created_by as createdBy,
               creator.display_name as createdByName
        FROM user_info u 
        LEFT JOIN user_info creator ON u.created_by = creator.user_id
        WHERE u.institution_id = ?
        ORDER BY u.created_at DESC
      `, [institutionId]);
      
      return users;
    } catch (error) {
      // Fallback if created_by column doesn't exist
      const [users] = await db.execute(`
        SELECT u.user_id as id, u.login_id as loginId, u.display_name as displayName, 
               u.first_name as firstName, u.last_name as lastName, u.user_type as userType,
               u.status, u.created_at as createdAt
        FROM user_info u 
        WHERE u.institution_id = ?
        ORDER BY u.created_at DESC
      `, [institutionId]);
      
      return users;
    }
  }

  async createUserByAdmin(userData, adminInstitutionId, createdByUserId) {
    const { login_id, password, display_name, first_name, last_name, user_type = 'employee' } = userData;
    
    // Check if user already exists in the same institution
    const [existingUser] = await db.execute(
      'SELECT user_id FROM user_info WHERE login_id = ? AND institution_id = ?',
      [login_id, adminInstitutionId]
    );
    
    if (existingUser.length > 0) {
      throw new Error('User already exists');
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Try to create user with created_by, fallback without it
    let userResult;
    try {
      [userResult] = await db.execute(
        'INSERT INTO user_info (login_id, display_name, first_name, last_name, password, user_type, status, institution_id, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [login_id, display_name, first_name, last_name, hashedPassword, user_type, 'active', adminInstitutionId, createdByUserId]
      );
    } catch (error) {
      // Fallback if created_by column doesn't exist
      [userResult] = await db.execute(
        'INSERT INTO user_info (login_id, display_name, first_name, last_name, password, user_type, status, institution_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [login_id, display_name, first_name, last_name, hashedPassword, user_type, 'active', adminInstitutionId]
      );
    }
    
    const userId = userResult.insertId;
    
    // Get user info
    const [newUser] = await db.execute(`
      SELECT u.user_id as id, u.login_id as loginId, u.display_name as displayName, 
             u.first_name as firstName, u.last_name as lastName, u.user_type as userType,
             u.created_at as createdAt
      FROM user_info u 
      WHERE u.user_id = ?
    `, [userId]);
    
    return newUser[0];
  }

  async getRoles(institutionId) {
    // Return basic roles since role tables don't exist
    return [
      { id: 1, name: 'Admin', description: 'Full access to all features' },
      { id: 2, name: 'Manager', description: 'Manage products and inventory' },
      { id: 3, name: 'Employee', description: 'Basic access to features' }
    ];
  }

  async getUserById(id) {
    const [users] = await db.execute(`
      SELECT u.user_id as id, u.login_id as loginId, u.display_name as displayName, 
             u.first_name as firstName, u.last_name as lastName, u.user_type as userType,
             u.status, u.created_at as createdAt, u.institution_id as institutionId
      FROM user_info u 
      WHERE u.user_id = ?
    `, [id]);
    
    return users.length > 0 ? users[0] : null;
  }

  async updateUser(id, userData) {
    const { display_name, first_name, last_name, user_type, status } = userData;
    
    await db.execute(
      'UPDATE user_info SET display_name = ?, first_name = ?, last_name = ?, user_type = ?, status = ? WHERE user_id = ?',
      [display_name, first_name, last_name, user_type, status, id]
    );
    
    return await this.getUserById(id);
  }

  async deleteUser(id, adminInstitutionId) {
    // Check if user exists and belongs to the same institution
    const [users] = await db.execute(
      'SELECT user_id, user_type FROM user_info WHERE user_id = ? AND institution_id = ?',
      [id, adminInstitutionId]
    );
    
    if (users.length === 0) {
      throw new Error('User not found or access denied');
    }
    
    // Prevent deleting admin users (optional safety check)
    if (users[0].user_type === 'admin') {
      throw new Error('Cannot delete admin users');
    }
    
    await db.execute('DELETE FROM user_info WHERE user_id = ?', [id]);
    return { message: 'User deleted successfully' };
  }

  async toggleUserStatus(id, adminInstitutionId) {
    // Get current user status
    const [users] = await db.execute(
      'SELECT user_id, status, user_type FROM user_info WHERE user_id = ? AND institution_id = ?',
      [id, adminInstitutionId]
    );
    
    if (users.length === 0) {
      throw new Error('User not found or access denied');
    }
    
    const user = users[0];
    
    // Prevent deactivating admin users (optional safety check)
    if (user.user_type === 'admin' && user.status === 'active') {
      throw new Error('Cannot deactivate admin users');
    }
    
    const newStatus = user.status === 'active' ? 'inactive' : 'active';
    
    await db.execute(
      'UPDATE user_info SET status = ? WHERE user_id = ?',
      [newStatus, id]
    );
    
    return await this.getUserById(id);
  }
}

module.exports = new UserService();