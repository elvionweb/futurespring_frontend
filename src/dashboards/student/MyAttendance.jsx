import React, { useState, useEffect } from 'react';
import DataTable from '../../components/dashboard/DataTable';
import { useAuth } from '../../context/AuthContext';
import { attendanceService } from '../../services/attendanceService';
import { studentService } from '../../services/studentService';

const MyAttendance = () => {
  const { user } = useAuth();
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const students = (await studentService.getAllStudents(1, 10000)).students;
        const me = students.find(s => s.userId?._id === user._id || s.userId === user._id);
        if (me) {
          const records = await attendanceService.getStudentAttendance(me._id);
          setAttendance(records);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAttendance();
  }, [user]);

  const columns = [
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
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold text-blue-700">Attendance Record</h1>
      <DataTable columns={columns} data={attendance} isLoading={loading} emptyMessage="No attendance records available." />
    </div>
  );
};

export default MyAttendance;
