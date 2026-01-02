import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userAPI } from '../services/api';
import UserForm from '../components/UserForm';
import UserList from '../components/UserList';

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await userAPI.getUsers();
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleUserSave = async (userData) => {
    try {
      if (editingUser) {
        await userAPI.updateUser(editingUser.id, userData);
      } else {
        await userAPI.createUser(userData);
      }
      fetchUsers();
      setEditingUser(null);
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  const handleUserDelete = async (id) => {
    try {
      await userAPI.deleteUser(id);
      fetchUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>User Management</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>
      
      <div className="dashboard-content">
        <UserForm 
          user={editingUser} 
          onSave={handleUserSave}
          onCancel={() => setEditingUser(null)}
        />
        <UserList 
          users={users}
          onEdit={setEditingUser}
          onDelete={handleUserDelete}
        />
      </div>
    </div>
  );
};

export default Dashboard;