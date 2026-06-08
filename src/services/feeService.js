import api from '../utils/axiosConfig';

export const feeService = {
  createFeeRecord: async (feeData) => {
    const response = await api.post('/fees', feeData);
    return response.data;
  },
  getStudentFees: async (studentId) => {
    const response = await api.get(`/fees/student/${studentId}`);
    return response.data;
  },
  updateFeeStatus: async (feeId, paymentData) => {
    const response = await api.put(`/fees/${feeId}/pay`, paymentData);
    return response.data;
  }
};
