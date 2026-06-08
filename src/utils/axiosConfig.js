/**
 * Global Axios Configuration
 * Sets the base URL from env variables and attaches auth JWT token to all requests.
 */
import axios from 'axios';

let baseURL = import.meta.env.VITE_API_URL || '/api';
// Ensure baseURL correctly points to the /api routes even if misconfigured in Vercel env vars
if (baseURL.startsWith('http')) {
  baseURL = baseURL.replace(/\/+$/, ''); // Remove trailing slashes
  if (!baseURL.endsWith('/api')) {
    baseURL += '/api';
  }
}

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercept requests to add the Bearer token
api.interceptors.request.use(
  (config) => {
    // Check localStorage for token
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercept responses to handle global errors (like 401 unauthorized)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Potentially clear token and redirect to login
      // localStorage.removeItem('token');
      // window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
