import api from '../utils/axiosConfig';

export const examService = {
  addExamResult: async (examData) => {
    const response = await api.post('/exams', examData);
    return response.data;
  },
  getStudentResults: async (studentId) => {
    const response = await api.get(`/exams/student/${studentId}`);
    return response.data;
  }
};
