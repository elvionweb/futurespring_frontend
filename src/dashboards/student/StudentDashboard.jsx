import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { studentService } from '../../services/studentService';
import { feeService } from '../../services/feeService';
import { fileService } from '../../services/fileService';
import { attendanceService } from '../../services/attendanceService';
import StatCard from '../../components/dashboard/StatCard';
import { BookOpen, FileText, CreditCard, Clock } from 'lucide-react';
import Loader from '../../components/Loader';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    attendance: '0%',
    assignments: 0,
    materials: 0,
    pendingFees: '0'
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const studentRes = await studentService.getAllStudents(1, 10000);
        const data = studentRes.students || studentRes;
        const me = data.find(s => s.userId?._id === user._id || s.userId === user._id);
        
        setProfile(me);
        
        if (me) {
          const [attend, fees, files] = await Promise.all([
             attendanceService.getStudentAttendance(me._id).catch(() => []),
             feeService.getStudentFees(me._id).catch(() => []),
             fileService.getFiles().catch(() => [])
          ]);

          // Compute Attendance Rate natively
          let attendancePercentage = 0;
          if (attend && attend.length > 0) {
            const present = attend.filter(a => a.status === 'Present').length;
            attendancePercentage = Math.round((present / attend.length) * 100);
          }

          // Compute Fees sum (Total unpaid balance)
          const pendingFees = fees.reduce((sum, f) => sum + (f.balance || 0), 0);

          setStats({
            attendance: `${attendancePercentage}%`,
            assignments: files.filter(f => f.type === 'Assignment').length,
            materials: files.filter(f => f.type === 'Material').length,
            pendingFees: pendingFees.toLocaleString()
          });
        }
      } catch (err) {
        console.error('Failed to fetch student dashboard data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-blue-700">Welcome back, {user?.name}</h1>
        {profile && <p className="text-gray-600 mt-1">Class: {profile.class} {profile.section} | Admission ID: {profile.admissionNumber}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Overall Attendance" value={stats.attendance} icon={<Clock size={24} />} colorClass="bg-indigo-500" />
        <StatCard title="Assignments" value={stats.assignments.toString()} icon={<FileText size={24} />} colorClass="bg-blue-500" />
        <StatCard title="Materials" value={stats.materials.toString()} icon={<BookOpen size={24} />} colorClass="bg-amber-500" />
        <StatCard title="Pending Fees" value={`₦${stats.pendingFees}`} icon={<CreditCard size={24} />} colorClass="bg-emerald-500" />
      </div>
      
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Announcements</h2>
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded text-blue-800 text-sm">
          <strong>School Trip:</strong> The science fair field trip is scheduled for next Friday. Please submit your consent forms.
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
