import api from '../utils/axiosConfig';

export const fileService = {
  uploadFile: async (formData) => {
    // IMPORTANT: formData must be passed to handle multipart/form-data
    const response = await api.post('/files', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },
  getFiles: async () => {
    const response = await api.get('/files');
    return response.data;
  },
  deleteFile: async (id) => {
    const response = await api.delete(`/files/${id}`);
    return response.data;
  }
};
