const { UserService } = require('../services');
const bcrypt = require('bcryptjs');

const createUser = async (req, res) => {
  try {
    const { institutionId, id: createdByUserId } = req.user;
    const userData = { ...req.body, institutionId };
    const user = await UserService.createUserByAdmin(userData, institutionId, createdByUserId);
    res.status(201).json({ message: 'User created successfully', user });
  } catch (error) {
    if (error.message === 'User already exists') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await UserService.getAllUsers(req.user.institutionId);
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getRoles = async (req, res) => {
  try {
    const { institutionId } = req.user;
    const roles = await UserService.getRoles(institutionId);
    res.json(roles);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userData = req.body;
    const user = await UserService.updateUser(id, userData);
    res.json({ message: 'User updated successfully', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { institutionId } = req.user;
    const result = await UserService.deleteUser(id, institutionId);
    res.json(result);
  } catch (error) {
    if (error.message === 'User not found or access denied' || error.message === 'Cannot delete admin users') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const toggleUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { institutionId } = req.user;
    const user = await UserService.toggleUserStatus(id, institutionId);
    res.json({ message: 'User status updated successfully', user });
  } catch (error) {
    if (error.message === 'User not found or access denied' || error.message === 'Cannot deactivate admin users') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { display_name, first_name, last_name, current_password, new_password } = req.body;
    const userId = req.user.id;
    
    const user = await UserService.getUserById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const updateData = { display_name, first_name, last_name };
    
    if (current_password && new_password) {
      const isValidPassword = await bcrypt.compare(current_password, user.password);
      if (!isValidPassword) {
        return res.status(400).json({ message: 'Current password is incorrect' });
      }
      updateData.password = await bcrypt.hash(new_password, 10);
    }

    const updatedUser = await UserService.updateUser(userId, updateData);
    res.json({ message: 'Profile updated successfully', user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await UserService.getUserById(req.user.id);
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { createUser, getAllUsers, getRoles, updateUser, deleteUser, toggleUserStatus, updateProfile, getProfile };