import React, { useState, useEffect } from 'react';
import DataTable from '../../components/dashboard/DataTable';
import { studentService } from '../../services/studentService';
import { attendanceService } from '../../services/attendanceService';
import { CheckCircle2, XCircle, Clock, Trash2 } from 'lucide-react';

const AttendanceMarking = () => {
  const [students, setStudents] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedClass, setSelectedClass] = useState('1');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [studentsData, attendanceData] = await Promise.all([
          studentService.getAllStudents(1, 10000).then(res => res.students),
          attendanceService.getClassAttendance(selectedClass, date)
        ]);
        
        // Filter locally for demo
        const filteredStudents = studentsData.filter(s => s.class === selectedClass);
        setStudents(filteredStudents);

        // MAP attendance status by studentId
        const recordMap = {};
        attendanceData.forEach(record => {
          recordMap[record.studentId?._id || record.studentId] = record.status;
        });
        setAttendanceRecords(recordMap);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [selectedClass, date]);

  const markStatus = async (studentId, status) => {
    try {
      await attendanceService.markAttendance({
        studentId,
        studentClass: selectedClass,
        date,
        status
      });
      setAttendanceRecords(prev => ({ ...prev, [studentId]: status }));
    } catch (err) {
      alert('Failed to mark attendance. Assure you are an authorized teacher.');
    }
  };

  const clearStatus = async (studentId) => {
    try {
      await attendanceService.deleteAttendance(studentId, date);
      setAttendanceRecords(prev => {
        const next = { ...prev };
        delete next[studentId];
        return next;
      });
    } catch (err) {
      alert('Failed to clear attendance.');
    }
  };

  const columns = [
    { header: 'Admission No', accessor: 'admissionNumber' },
    { header: 'Name', render: (row) => row.userId?.name || 'N/A' },
    { header: 'Current Status', render: (row) => {
      const status = attendanceRecords[row._id];
      if (!status) return <span className="text-gray-400 text-sm">Not Marked</span>;
      return <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
        status === 'Present' ? 'bg-green-100 text-green-800' :
        status === 'Absent' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
      }`}>{status}</span>;
    }},
    { header: 'Mark Attendance', render: (row) => (
      <div className="flex gap-2 items-center">
        <button onClick={() => markStatus(row._id, 'Present')} className="p-1 rounded text-green-600 bg-green-50 hover:bg-green-100" title="Present"><CheckCircle2 size={20} /></button>
        <button onClick={() => markStatus(row._id, 'Absent')} className="p-1 rounded text-red-600 bg-red-50 hover:bg-red-100" title="Absent"><XCircle size={20} /></button>
        <button onClick={() => markStatus(row._id, 'Late')} className="p-1 rounded text-amber-600 bg-amber-50 hover:bg-amber-100" title="Late"><Clock size={20} /></button>
        {attendanceRecords[row._id] && (
          <button onClick={() => clearStatus(row._id)} className="p-1.5 rounded text-gray-500 bg-gray-50 hover:bg-gray-200 ml-2 border border-gray-200" title="Clear/Delete"><Trash2 size={16} /></button>
        )}
      </div>
    )}
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-blue-700">Mark Attendance</h1>
      
      <div className="flex gap-4 mb-6">
        <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} className="border-gray-300 rounded-md py-2 px-3 shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 font-medium">
          <option value="1">Primary 1</option>
          <option value="2">Primary 2</option>
          <option value="3">Primary 3</option>
          <option value="4">Primary 4</option>
          <option value="5">Primary 5</option>
          <option value="6">Primary 6</option>
          <option value="7">J.S.S.1</option>
          <option value="8">J.S.S.2</option>
          <option value="9">J.S.S.3</option>
          <option value="10">S.S.1</option>
          <option value="11">S.S.2</option>
          <option value="12">S.S.3</option>
        </select>
        
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="border-gray-300 rounded-md py-2 px-3 shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-sm font-medium" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-1">
        <DataTable columns={columns} data={students} isLoading={loading} emptyMessage={`No students found in class ${selectedClass}.`} />
      </div>
    </div>
  );
};

export default AttendanceMarking;
