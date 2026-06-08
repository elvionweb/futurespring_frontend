import api from '../utils/axiosConfig';

export const attendanceService = {
  markAttendance: async (attendanceData) => {
    const response = await api.post('/attendance', attendanceData);
    return response.data;
  },
  getClassAttendance: async (studentClass, date) => {
    const response = await api.get(`/attendance/class?studentClass=${encodeURIComponent(studentClass)}&date=${encodeURIComponent(date)}`);
    return response.data;
  },
  getStudentAttendance: async (studentId) => {
    const response = await api.get(`/attendance/student/${studentId}`);
    return response.data;
  },
  deleteAttendance: async (studentId, date) => {
    const response = await api.delete(`/attendance?studentId=${studentId}&date=${date}`);
    return response.data;
  }
};
