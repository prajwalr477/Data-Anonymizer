import api from './api';

export const anonymizeText = async (text) => {
  try {
    const response = await api.post('/anonymize/text', { text });
    return response.data.data;
  } catch (error) {
    throw error;
  }
};

export const anonymizeFile = async (file) => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await api.post('/anonymize/file', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    
    return response.data.data;
  } catch (error) {
    throw error;
  }
};

export const detectPII = async (text) => {
  try {
    const response = await api.post('/anonymize/detect', { text });
    return response.data.data;
  } catch (error) {
    throw error;
  }
};

export const getLogs = async (page = 1, limit = 10) => {
  try {
    const response = await api.get('/logs', {
      params: { page, limit }
    });
    return response.data.data;
  } catch (error) {
    throw error;
  }
};

export const getStats = async () => {
  try {
    const response = await api.get('/stats/stats');
    return response.data.data;
  } catch (error) {
    throw error;
  }
};
