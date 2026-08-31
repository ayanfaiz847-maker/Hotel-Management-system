import axios from 'axios';

const getApiBaseUrl = () => {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL.replace(/\/+$/, '');
  }

  const { protocol, hostname } = window.location;

  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return 'http://localhost:5000/api';
  }

  return `${protocol}//${hostname}:5000/api`;
};

const API_URL = getApiBaseUrl();

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const hasToken = Boolean(localStorage.getItem('token'));
      const pathname = window.location.pathname;

      if (hasToken) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }

      if (pathname.startsWith('/admin')) {
        window.location.href = '/admin-login';
      } else if (pathname.startsWith('/user')) {
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

export default api;
