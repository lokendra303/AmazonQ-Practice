import axios from 'axios';

const API_BASE_URL = process.env.NODE_ENV === 'production' ? '/api' : 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

export const productAPI = {
  getAll: () => api.get('/products'),
  getById: (id) => api.get(`/products/${id}`),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
};

export const stockAPI = {
  addStock: (data) => api.post('/stock/add', data),
  removeStock: (data) => api.post('/stock/remove', data),
  getMovements: () => api.get('/stock/movements'),
  getProductMovements: (productId) => api.get(`/stock/movements/${productId}`),
};

export const salesAPI = {
  create: (data) => api.post('/sales', data),
  getAll: () => api.get('/sales'),
  getProfitAnalysis: () => api.get('/sales/profit-analysis'),
  getTopProducts: () => api.get('/sales/top-products'),
  createWaste: (data) => api.post('/sales/waste', data),
  getWaste: () => api.get('/sales/waste'),
  getWasteAnalysis: () => api.get('/sales/waste-analysis'),
};

export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  createUser: (data) => api.post('/users/create', data),
  getAllUsers: () => api.get('/users/all'),
  getRoles: () => api.get('/users/roles'),
  updateUser: (id, data) => api.put(`/users/${id}`, data),
  deleteUser: (id) => api.delete(`/users/${id}`),
  toggleUserStatus: (id) => api.patch(`/users/${id}/toggle-status`),
};

export const variantAPI = {
  create: (data) => api.post('/variants', data),
  getAll: () => api.get('/variants'),
  getByProduct: (productId) => api.get(`/variants/product/${productId}`),
  update: (id, data) => api.put(`/variants/${id}`, data),
  delete: (id) => api.delete(`/variants/${id}`),
};

export default api;