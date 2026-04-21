// axios.js - Centralized API configuration
// All frontend API calls go through this file

import axios from 'axios';

// Base URL for the backend API
// Change this if your backend runs on a different port
const API_BASE_URL = 'http://localhost:5000/api';

// Create a custom axios instance with the base URL
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - automatically adds JWT token to every request
// The token is stored in localStorage after login
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handles 401 Unauthorized globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If we're already on an auth route (login/register), don't redirect again on failure
    const isAuthPath = error.config.url.includes('/auth/login') || error.config.url.includes('/auth/register');

    if (error.response?.status === 401 && !isAuthPath) {
      // Check role to decide where to kick them back to
      const savedUser = JSON.parse(sessionStorage.getItem('user') || '{}');
      const isAdmin   = savedUser.role === 'admin';

      sessionStorage.removeItem('token');
      sessionStorage.removeItem('user');

      // Redirect based on role
      if (isAdmin) {
        window.location.href = '/admin-login';
      } else {
        window.location.href = '/auth';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
