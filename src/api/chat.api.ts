import api from './client';

export const sendMessage = async (message: string, chatId?: string) => {
  const response = await api.post('/chat', { message, chatId });
  return response.data;
};

export const getChats = async () => {
  const response = await api.get('/chat');
  return response.data;
};

export const getMessages = async (chatId: string) => {
  const response = await api.get(`/chat/${chatId}/messages`);
  return response.data;
};

export const uploadDiseaseImage = async (file: File, chatId?: string) => {
  const formData = new FormData();
  formData.append('image', file);
  if (chatId) formData.append('chatId', chatId);

  const response = await api.post('/upload/disease', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};