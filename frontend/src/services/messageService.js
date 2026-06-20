import api from './api';

export const getConversations = async () => {
  const res = await api.get('/messages/conversations');
  return res.data;
};

export const startConversation = async (recipientId, text, propertyId) => {
  const res = await api.post('/messages/conversations', { recipientId, text, propertyId });
  return res.data;
};

export const getMessages = async (conversationId) => {
  const res = await api.get(`/messages/conversations/${conversationId}`);
  return res.data;
};

export const sendMessage = async (conversationId, text) => {
  const res = await api.post(`/messages/conversations/${conversationId}`, { text });
  return res.data;
};
