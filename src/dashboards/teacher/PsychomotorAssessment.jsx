import React, { useState, useEffect } from 'react';
import { studentService } from '../../services/studentService';
import api from '../../utils/axiosConfig';
import Loader from '../../components/Loader';

const PSYCHOMOTOR_FIELDS = [
  'punctuality', 'attendance', 'reliability', 'neatness', 
  'politeness', 'honesty', 'relationship', 'selfControl', 
  'cooperation', 'responsibility', 'attentiveness', 
  'initiative', 'organise', 'perseverance'
];

const PsychomotorAssessment = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    studentId: '',
    term: 'First Term',
    academicYear: '2025/2026',
    punctuality: 3, attendance: 3, reliability: 3, neatness: 3,
    politeness: 3, honesty: 3, relationship: 3, selfControl: 3,
    cooperation: 3, responsibility: 3, attentiveness: 3,
    initiative: 3, organise: 3, perseverance: 3,
    formMasterReport: '',
    principalReport: '',
    nextTermBegins: '',
    nextTermFees: ''
  });

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = (await studentService.getAllStudents(1, 10000)).students;
        setStudents(data);
        if (data.length > 0) setFormData(prev => ({ ...prev, studentId: data[0]._id }));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: PSYCHOMOTOR_FIELDS.includes(name) ? Number(value) : value 
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/term-reports', formData);
      alert('Psychomotor Term Report securely uploaded!');
    } catch (err) {
      alert('Failed to upload term report details.');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <h1 className="text-2xl font-bold text-blue-700">Form Master Term Report</h1>
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        {loading ? <Loader /> : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-gray-200">
              <div>
                <label className="block text-sm font-medium text-gray-700">Select Student</label>
                <select 
                  name="studentId" required value={formData.studentId} onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                >
                  {students.map(s => (
                    <option key={s._id} value={s._id}>{s.userId?.name} ({s.class})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Term</label>
                <select 
                  name="term" required value={formData.term} onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                >
                  <option value="First Term">First Term</option>
                  <option value="Second Term">Second Term</option>
                  <option value="Third Term">Third Term</option>
                </select>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Continuous Psychomotor Skills (Rate 1-5)</h3>
              <p className="text-xs text-blue-600 mb-4 font-semibold text-center bg-blue-50 p-2 rounded">
                 1 = Poor | 2 = Fair | 3 = Very Good | 4 = Excellent | 5 = Exceptional
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {PSYCHOMOTOR_FIELDS.map(field => (
                  <div key={field}>
                    <label className="block text-xs font-semibold text-gray-700 capitalize mb-1">{field}</label>
                    <input 
                      type="number" name={field} min="1" max="5" required
                      value={formData[field]} onChange={handleChange}
                      className="block w-full rounded-md text-sm border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-center bg-gray-50 font-bold" 
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-gray-200 space-y-4">
               <div>
                  <label className="block text-sm font-medium text-gray-700">Form Master's Report</label>
                  <input type="text" name="formMasterReport" placeholder="e.g. Good Result, There is room for improvement." value={formData.formMasterReport} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500" />
               </div>
               <div>
                  <label className="block text-sm font-medium text-gray-700">Principal's Report</label>
                  <input type="text" name="principalReport" placeholder="e.g. Need more focus on Mathematics." value={formData.principalReport} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500" />
               </div>
               
               <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-medium text-gray-700">Next Term Begins</label>
                    <input type="text" name="nextTermBegins" placeholder="e.g. 6th January, 2025" value={formData.nextTermBegins} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500" />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700">Next Term Fees (₦)</label>
                    <input type="text" name="nextTermFees" placeholder="e.g. 86,000" value={formData.nextTermFees} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500" />
                 </div>
               </div>
            </div>

            <div className='flex justify-end pt-4 mt-6'>
              <button type="submit" className="bg-blue-600 text-white rounded-md px-6 py-2.5 font-medium shadow hover:bg-blue-700 transition">
                Upload Master Assessment
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default PsychomotorAssessment;
