/**
 * Auth Service
 * Calls backend API endpoints for authentication.
 */
import api from '../utils/axiosConfig';

export const authService = {
  // Register a new user
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  // Login user
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  // Get current user profile (protected)
  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  }
};
