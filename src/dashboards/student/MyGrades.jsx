import React, { useState, useEffect } from 'react';
import DataTable from '../../components/dashboard/DataTable';
import { useAuth } from '../../context/AuthContext';
import { examService } from '../../services/examService';
import { studentService } from '../../services/studentService';
import { Link } from 'react-router-dom';

const MyGrades = () => {
  const { user } = useAuth();
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGrades = async () => {
      try {
        const students = (await studentService.getAllStudents(1, 10000)).students;
        const me = students.find(s => s.userId?._id === user._id || s.userId === user._id);
        if (me) {
          const results = await examService.getStudentResults(me._id);
          setGrades(results);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchGrades();
  }, [user]);

  const columns = [
    { header: 'Date', render: (row) => new Date(row.createdAt).toLocaleDateString() },
    { header: 'Subject', accessor: 'subject' },
    { header: 'Score (Out of 100)', render: (row) => Math.round(Number(row.score) || 0) },
    { header: 'Percentage', render: (row) => {
      const p = Math.round(Number(row.score) || 0);
      return <span className={`font-semibold ${p >= 80 ? 'text-green-600' : p >= 50 ? 'text-amber-600' : 'text-red-600'}`}>{p}%</span>
    }}
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <h1 className="text-2xl font-bold text-blue-700">My Grades</h1>
        <Link 
          to="/dashboard/student/report-card" 
          className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium shadow hover:bg-indigo-700 transition flex items-center gap-2 text-sm"
        >
          📄 Download Report Card PDF
        </Link>
      </div>
      <DataTable columns={columns} data={grades} isLoading={loading} emptyMessage="No grades have been posted yet." />
    </div>
  );
};

export default MyGrades;
