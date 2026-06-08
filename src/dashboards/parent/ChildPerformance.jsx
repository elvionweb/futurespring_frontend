import React, { useState, useEffect } from 'react';
import DataTable from '../../components/dashboard/DataTable';
import { useAuth } from '../../context/AuthContext';
import { studentService } from '../../services/studentService';
import { examService } from '../../services/examService';
import { attendanceService } from '../../services/attendanceService';
import Loader from '../../components/Loader';

const ChildPerformance = () => {
  const { user } = useAuth();
  const [children, setChildren] = useState([]);
  const [selectedChildId, setSelectedChildId] = useState('');
  
  const [grades, setGrades] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch children specific to parent
  useEffect(() => {
    const fetchChildren = async () => {
      try {
        const allStudents = (await studentService.getAllStudents(1, 10000)).students;
        const myChildren = allStudents.filter(s => s.parentId?._id === user._id || s.parentId === user._id);
        setChildren(myChildren);
        if (myChildren.length > 0) {
          setSelectedChildId(myChildren[0]._id);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchChildren();
  }, [user]);

  // Fetch performance based on selected child
  useEffect(() => {
    if (!selectedChildId) {
      setLoading(false);
      return;
    }
    const fetchPerformance = async () => {
      setLoading(true);
      try {
        const [gradesData, attendData] = await Promise.all([
          examService.getStudentResults(selectedChildId),
          attendanceService.getStudentAttendance(selectedChildId)
        ]);
        setGrades(gradesData);
        setAttendance(attendData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPerformance();
  }, [selectedChildId]);

  const gradeCols = [
    { header: 'Subject', accessor: 'subject' },
    { header: 'Score', render: (row) => `${Math.round(Number(row.score) || 0)}/100` },
    { header: 'Percentage', render: (row) => `${Math.round(Number(row.score) || 0)}%` },
    { header: 'Date', render: (row) => new Date(row.createdAt).toLocaleDateString() }
  ];

  const attendCols = [
    { header: 'Date', render: (row) => new Date(row.date).toLocaleDateString() },
    { header: 'Status', render: (row) => (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
        row.status === 'Present' ? 'bg-green-100 text-green-800' :
        row.status === 'Absent' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
      }`}>
        {row.status}
      </span>
    )}
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-blue-700">Child Performance</h1>
      
      {children.length > 0 && (
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm inline-block w-full sm:w-auto">
          <label className="block text-sm font-medium text-gray-500 mb-1">Select Child</label>
          <select 
            value={selectedChildId} 
            onChange={(e) => setSelectedChildId(e.target.value)}
            className="block w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm font-medium pr-10"
          >
            {children.map(c => (
              <option key={c._id} value={c._id}>{c.userId?.name || 'Unnamed'}</option>
            ))}
          </select>
        </div>
      )}

      {loading ? <Loader /> : selectedChildId ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Academic Results</h2>
            <DataTable columns={gradeCols} data={grades} isLoading={false} emptyMessage="No grades found." />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Attendance</h2>
            <DataTable columns={attendCols} data={attendance} isLoading={false} emptyMessage="No attendance records found." />
          </div>
        </div>
      ) : (
        <p className="text-gray-500">No student profiles linked to this parent account.</p>
      )}
    </div>
  );
};

export default ChildPerformance;
