import axios from 'axios';

// base URL for our backend api - change this in .env if backend runs elsewhere
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// before every request, check if we have a token saved and attach it
// this way we don't have to manually add the header in every single call
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('propspace_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// if the backend ever tells us our token is bad/expired, log the user out
// automatically instead of leaving them stuck
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('propspace_token');
      localStorage.removeItem('propspace_user');
      // only redirect if we're not already on the login page
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
