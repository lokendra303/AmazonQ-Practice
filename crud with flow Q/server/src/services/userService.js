const con = require('../config/database');

class UserService {
  getAllUsers() {
    return new Promise((resolve, reject) => {
      con.query('SELECT * FROM users', (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  createUser(userData) {
    return new Promise((resolve, reject) => {
      con.query('INSERT INTO users SET ?', userData, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  updateUser(id, userData) {
    return new Promise((resolve, reject) => {
      const data = [userData.name, userData.email, userData.password, id];
      con.query('UPDATE users SET name = ?, email = ?, password = ? WHERE id = ?', data, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  deleteUser(id) {
    return new Promise((resolve, reject) => {
      con.query('DELETE FROM users WHERE id = ?', id, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }
}

module.exports = new UserService();