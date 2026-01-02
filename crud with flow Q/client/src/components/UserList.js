import React, { useState } from 'react';

const UserList = ({ users, onEdit, onDelete }) => {
  const [showPasswords, setShowPasswords] = useState({});

  const togglePassword = (userId) => {
    setShowPasswords(prev => ({
      ...prev,
      [userId]: !prev[userId]
    }));
  };

  return (
    <div className="user-list">
      <h3>Users</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Password</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                {showPasswords[user.id] ? user.password : '••••••'}
                <span 
                  onClick={() => togglePassword(user.id)} 
                  className="eye-icon"
                >
                  {showPasswords[user.id] ? '👁️' : '👁️‍🗨️'}
                </span>
              </td>
              <td>
                <button onClick={() => onEdit(user)} className="edit-btn">
                  Edit
                </button>
                <button 
                  onClick={() => onDelete(user.id)} 
                  className="delete-btn"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;