import api from './api';

// all the auth related api calls live here, keeps components clean
export const registerUser = async (userData) => {
  const res = await api.post('/auth/register', userData);
  return res.data;
};

export const loginUser = async (credentials) => {
  const res = await api.post('/auth/login', credentials);
  return res.data;
};

export const getCurrentUser = async () => {
  const res = await api.get('/auth/me');
  return res.data;
};

export const updateProfile = async (profileData) => {
  const res = await api.put('/users/profile', profileData);
  return res.data;
};

export const changePassword = async (passwordData) => {
  const res = await api.put('/users/change-password', passwordData);
  return res.data;
};
