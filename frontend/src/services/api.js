import axios from 'axios';

const API_URL ='http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const sweetService = {
  getAllSweets: () => api.get('/sweets'),
  getSweet: (id) => api.get(`/sweets/${id}`),
  createSweet: (data) => api.post('/sweets', data),
  updateSweet: (id, data) => api.put(`/sweets/${id}`, data),
  deleteSweet: (id) => api.delete(`/sweets/${id}`),
  searchSweets: (params) => api.get('/sweets/search', { params }),
  purchaseSweet: (id, quantity) => api.post(`/sweets/${id}/purchase`, { quantity }),
  restockSweet: (id, quantity) => api.post(`/sweets/${id}/restock`, { quantity }),
};

export const authService = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  getMe: () => api.get('/auth/me'),
};

export default api;