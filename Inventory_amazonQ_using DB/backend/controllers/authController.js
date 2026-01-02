const { UserService } = require('../services');

const register = async (req, res) => {
  try {
    const userData = req.body;
    const result = await UserService.createUser(userData);
    res.status(201).json({ message: 'User created successfully', user: result });
  } catch (error) {
    if (error.message === 'User already exists') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { login_id, password } = req.body;
    const result = await UserService.authenticateUser(login_id, password);
    res.json({ 
      message: 'Login successful', 
      token: result.token,
      user: result.user
    });
  } catch (error) {
    if (error.message === 'User not found' || error.message === 'Invalid password') {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { register, login };