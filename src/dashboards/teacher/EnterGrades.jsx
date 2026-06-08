import React, { useState, useEffect } from 'react';
import { studentService } from '../../services/studentService';
import { examService } from '../../services/examService';

// Class-based subject mappings
const getSubjectsForClass = (className) => {
  if (!className) return [];
  const upper = className.toUpperCase();
  if ((upper.includes('S.S') && !upper.includes('J.S.S')) || upper.includes('10') || upper.includes('11') || upper.includes('12')) {
    return ["English Language", "Mathematics", "Biology", "Chemistry", "Physics", "Geography", "Economics", "Civic Education", "Further Maths", "Agricultural Science", "Computer Studies"];
  }
  return ["English Language", "Mathematics", "Basic Science", "Social Studies", "C.R.S", "Quantitative Reasoning", "Verbal Reasoning"];
};

const EnterGrades = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // New Continuous Assessment State
  const [formData, setFormData] = useState({ 
    studentId: '', 
    subject: '', 
    term: 'First Term',
    project: '', 
    firstTest: '', 
    secondTest: '', 
    examScore: '', 
    teacherRemark: '' 
  });

  const [availableSubjects, setAvailableSubjects] = useState([]);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = (await studentService.getAllStudents(1, 10000)).students;
        setStudents(data);
        if (data.length > 0) {
          const firstKid = data[0];
          setFormData(prev => ({ ...prev, studentId: firstKid._id }));
          const subjects = getSubjectsForClass(firstKid.class);
          setAvailableSubjects(subjects);
          if(subjects.length > 0) setFormData(prev => ({ ...prev, subject: subjects[0] }));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  // Update dynamic subjects when student changes
  const handleStudentChange = (e) => {
    const selectedId = e.target.value;
    setFormData({ ...formData, studentId: selectedId });
    const selectedStudent = students.find(s => s._id === selectedId);
    if (selectedStudent) {
      const subjects = getSubjectsForClass(selectedStudent.class);
      setAvailableSubjects(subjects);
      setFormData(prev => ({ ...prev, subject: subjects[0] || '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await examService.addExamResult(formData);
      alert('Continuous Assessment Grade saved safely.');
      setFormData(prev => ({ ...prev, project: '', firstTest: '', secondTest: '', examScore: '', teacherRemark: '' }));
    } catch (err) {
      alert('Failed to save assessment');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <h1 className="text-2xl font-bold text-blue-700">Enter Exam Grades</h1>
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        {loading ? <p>Loading students...</p> : (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Student & Class Demographics */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Select Student</label>
                <select 
                  required
                  value={formData.studentId}
                  onChange={handleStudentChange}
                  className="mt-1 block w-50 md:w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm"
                >
                  {students.map(s => (
                    <option key={s._id} value={s._id}>{s.userId?.name} ({s.class})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Term</label>
                <select 
                  required
                  value={formData.term}
                  onChange={e => setFormData({...formData, term: e.target.value})}
                  className="mt-1 block w-24 md:w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm"
                >
                  <option value="First Term">First Term</option>
                  <option value="Second Term">Second Term</option>
                  <option value="Third Term">Third Term</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Subject Mapping</label>
                <select 
                  required
                  value={formData.subject}
                  onChange={e => setFormData({...formData, subject: e.target.value})}
                  className="mt-1 block w-46 md:w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                >
                  {availableSubjects.map((sub, idx) => (
                    <option key={idx} value={sub}>{sub}</option>
                  ))}
                </select>
                <p className="text-xs text-gray-400 mt-1">Subjects automatically filter by student class bounds.</p>
              </div>
            </div>

            {/* Continuous Assessment Matrix Grid */}
            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-md font-semibold text-gray-800 mb-4">Continuous Assessment Breakdown (100 Marks Max)</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Project <span className="text-blue-600">(10%)</span></label>
                  <input 
                    type="number" required max="10" min="0" placeholder="0-10"
                    value={formData.project}
                    onChange={e => setFormData({...formData, project: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">1st Test <span className="text-blue-600">(15%)</span></label>
                  <input 
                    type="number" required max="15" min="0" placeholder="0-15"
                    value={formData.firstTest}
                    onChange={e => setFormData({...formData, firstTest: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">2nd Test <span className="text-blue-600">(15%)</span></label>
                  <input 
                    type="number" required max="15" min="0" placeholder="0-15"
                    value={formData.secondTest}
                    onChange={e => setFormData({...formData, secondTest: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Exam <span className="text-blue-600">(60%)</span></label>
                  <input 
                    type="number" required max="60" min="0" placeholder="0-60"
                    value={formData.examScore}
                    onChange={e => setFormData({...formData, examScore: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" 
                  />
                </div>
              </div>
            </div>

            {/* Remark field */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Subject Teacher Remark</label>
              <input 
                type="text" placeholder="e.g. Excellent performance, keep it up!"
                value={formData.teacherRemark}
                onChange={e => setFormData({...formData, teacherRemark: e.target.value})}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" 
              />
            </div>

            <div className='flex justify-end pt-4'>
              <button type="submit" className="bg-indigo-600 text-white rounded-md px-6 py-2.5 font-medium shadow hover:bg-indigo-700 transition">
                Securely Upload Grades
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default EnterGrades;
