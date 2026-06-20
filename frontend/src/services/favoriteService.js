import api from './api';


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
