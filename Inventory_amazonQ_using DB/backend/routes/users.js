const express = require('express');
const { createUser, getAllUsers, getRoles, updateUser, deleteUser, toggleUserStatus, updateProfile, getProfile } = require('../controllers/userController');
const auth = require('../middleware/auth');
const { adminOnly, roleAuth } = require('../middleware/roleAuth');
const router = express.Router();

// Admin-only routes for user management
router.post('/create', adminOnly, createUser);
router.get('/all', adminOnly, getAllUsers);
router.get('/roles', adminOnly, getRoles);
router.put('/:id', adminOnly, updateUser);
router.delete('/:id', adminOnly, deleteUser);
router.patch('/:id/toggle-status', adminOnly, toggleUserStatus);

// User profile routes (any authenticated user)
router.get('/profile', auth, getProfile);
router.put('/profile', auth, updateProfile);

module.exports = router;