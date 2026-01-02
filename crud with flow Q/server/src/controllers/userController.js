const userService = require('../services/userService');

class UserController {
  async getUsers(req, res) {
    try {
      const users = await userService.getAllUsers();
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: 'Database error' });
    }
  }

  async createUser(req, res) {
    try {
      const result = await userService.createUser(req.body);
      res.status(201).json(result);
    } catch (error) {
      res.status(500).json({ error: 'Database error' });
    }
  }

  async updateUser(req, res) {
    try {
      const result = await userService.updateUser(req.params.id, req.body);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: 'Database error' });
    }
  }

  async deleteUser(req, res) {
    try {
      const result = await userService.deleteUser(req.params.id);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: 'Database error' });
    }
  }
}

module.exports = new UserController();