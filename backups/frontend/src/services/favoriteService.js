import api from './api';

// favorites are now stored for real in the database, linked to the logged in user
export const getFavorites = async () => {
  const res = await api.get('/favorites');
  return res.data;
};

export const addFavorite = async (propertyId) => {
  const res = await api.post(`/favorites/${propertyId}`);
  return res.data;
};

export const removeFavorite = async (propertyId) => {
  const res = await api.delete(`/favorites/${propertyId}`);
  return res.data;
};
