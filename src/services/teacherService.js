import api from '../utils/axiosConfig';

export const teacherService = {
  createTeacher: async (teacherData) => {
    const response = await api.post('/teachers', teacherData);
    return response.data;
  },
  getAllTeachers: async () => {
    const response = await api.get('/teachers');
    return response.data;
  },
  getDashboardStats: async () => {
    const response = await api.get('/teachers/dashboard-stats');
    return response.data;
  },
  getTeacherById: async (id) => {
    const response = await api.get(`/teachers/${id}`);
    return response.data;
  },
  updateTeacher: async (id, teacherData) => {
    const response = await api.put(`/teachers/${id}`, teacherData);
    return response.data;
  },
  deleteTeacher: async (id) => {
    const response = await api.delete(`/teachers/${id}`);
    return response.data;
  }
};
