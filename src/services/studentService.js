/**
 * Student Service
 * Calls backend API endpoints for student-related actions.
 */
import api from '../utils/axiosConfig';

export const studentService = {
  createStudent: async (studentData) => {
    const response = await api.post('/students', studentData);
    return response.data;
  },
  getAllStudents: async (page = 1, limit = 15, search = '') => {
    const params = new URLSearchParams();
    if (page) params.append('page', page);
    if (limit) params.append('limit', limit);
    if (search) params.append('search', search);

    const response = await api.get(`/students?${params.toString()}`);
    return response.data;
  },
  getStudentById: async (id) => {
    const response = await api.get(`/students/${id}`);
    return response.data;
  },
  updateStudent: async (id, studentData) => {
    const response = await api.put(`/students/${id}`, studentData);
    return response.data;
  },
  deleteStudent: async (id) => {
    const response = await api.delete(`/students/${id}`);
    return response.data;
  }
};
