
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL.replace(/\/+$/, '')}/api`
    : '/api',
  headers: { 'Content-Type': 'application/json' }
});

// Add scorer token to requests when available
api.interceptors.request.use(config => {
  const token = sessionStorage.getItem('scorerToken');
  if (token) {
    config.headers['x-scorer-token'] = token;
  }

  // Add admin token if available
  const adminToken = localStorage.getItem('localscore_admin_token');
  if (adminToken) {
    // Use dedicated header to avoid conflicts with scorer tokens
    config.headers['x-admin-token'] = adminToken;
  }

  return config;
});

export default api;
