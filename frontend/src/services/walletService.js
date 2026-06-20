import api from './api';

export const getWallet = async () => {
  const res = await api.get('/wallet');
  return res.data;
};

export const topUp = async (amount) => {
  const res = await api.post('/wallet/top-up', { amount });
  return res.data;
};

export const withdraw = async (amount) => {
  const res = await api.post('/wallet/withdraw', { amount });
  return res.data;
};
