// AuthContext.jsx - Manages user authentication state globally
// Any component can access user info and login/logout via this context

import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

// Create the context
const AuthContext = createContext(null);

// AuthProvider wraps the whole app so any child can use auth state
export const AuthProvider = ({ children }) => {
  // Initialize user state from localStorage (persists on refresh)
  const [user, setUser] = useState(() => {
    const saved = sessionStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Register a new user
  const register = async (name, email, password) => {
    setLoading(true);
    setError(null);
    try {
      // POST /api/auth/register
      const { data } = await api.post('/auth/register', { name, email, password });

      // Save token and user info to localStorage
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      setUser(data);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed';
      setError(msg);
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  // Login existing user
  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      // POST /api/auth/login
      const { data } = await api.post('/auth/login', { email, password });

      sessionStorage.setItem('token', data.token);
      sessionStorage.setItem('user', JSON.stringify(data));
      setUser(data);
      // Return the data so callers can immediately check role without localStorage timing issues
      return { success: true, user: data };
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed';
      setError(msg);
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  // Logout user
  const logout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    setUser(null);
  };


  // Provide auth state and methods to all children
  return (
    <AuthContext.Provider value={{ user, loading, error, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for easy access: const { user, login } = useAuth();
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
};
