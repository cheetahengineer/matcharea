import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Otomatis kirim token JWT jika admin sudah login
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('matcharea_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ========================
// PUBLIC API
// ========================
export const getProducts = (category = 'All') => {
  const params = category !== 'All' ? { category } : {};
  return api.get('/products', { params });
};

export const createOrder = (orderData) => {
  return api.post('/orders', orderData);
};

export const trackOrder = (id) => api.get(`/orders/${id}`);

// ========================
// ADMIN API (JWT)
// ========================
export const loginAdmin = (credentials) => api.post('/auth/login', credentials);
export const getAdminOrders = () => api.get('/admin/orders');
export const updateOrderStatus = (id, status) =>
  api.patch(`/admin/orders/${id}/status`, { status });
export const addProduct = (data) => api.post('/admin/products', data);
export const updateProduct = (id, data) => api.put(`/admin/products/${id}`, data);
export const deleteProduct = (id) => api.delete(`/admin/products/${id}`);

export default api;