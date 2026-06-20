import api from './api';

// get all properties, optionally passing filter params like city/price/type
export const getProperties = async (filters = {}) => {
  const res = await api.get('/properties', { params: filters });
  return res.data;
};

export const getPropertyById = async (id) => {
  const res = await api.get(`/properties/${id}`);
  return res.data;
};

export const getMyListings = async () => {
  const res = await api.get('/properties/my-listings');
  return res.data;
};

export const createProperty = async (propertyData) => {
  const res = await api.post('/properties', propertyData);
  return res.data;
};

export const updateProperty = async (id, propertyData) => {
  const res = await api.put(`/properties/${id}`, propertyData);
  return res.data;
};

export const deleteProperty = async (id) => {
  const res = await api.delete(`/properties/${id}`);
  return res.data;
};
