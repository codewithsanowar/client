import axios from 'axios';
import { server } from '../config';
import toast from 'react-hot-toast';

// Custom axios instance
const api = axios.create({
  baseURL: server,
  withCredentials: true,
});

// Request interceptor - auto add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      toast.error('Session expired. Please login again.');
    }
    return Promise.reject(error);
  }
);

export default api;

