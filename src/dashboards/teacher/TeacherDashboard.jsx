import React, { useState, useEffect } from 'react';
import { Users, Mail, User, BookOpen, DownloadCloud } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import { useAuth } from '../../context/AuthContext';
import { teacherService } from '../../services/teacherService';

const TeacherDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalStudents: 0, materialsUploaded: 0, pendingGrades: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await teacherService.getDashboardStats();
        setStats(data);
      } catch (err) {
        console.error('Failed to fetch teacher dashboard stats', err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-blue-700">Welcome back, {user?.name}</h1>
          <p className="text-gray-700 mt-1">Here is your daily overview.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard title="Teacher Name" value={user?.name || "N/A"} icon={<User size={24} />} colorClass="bg-indigo-500" />
        <StatCard title="Actual Email" value={user?.email || "N/A"} icon={<Mail size={24} />} colorClass="bg-red-500" />
        <StatCard title="Total Students" value={stats.totalStudents.toString()} icon={<Users size={24} />} colorClass="bg-blue-500" />
        <StatCard title="Pending Grades" value={stats.pendingGrades.toString()} icon={<BookOpen size={24} />} colorClass="bg-amber-500" />
        <StatCard title="Materials Uploaded" value={stats.materialsUploaded.toString()} icon={<DownloadCloud size={24} />} colorClass="bg-emerald-500" />
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button className="p-4 border border-indigo-100 bg-indigo-50 rounded-lg text-indigo-700 hover:bg-indigo-100 transition font-medium text-left">
            Submit Attendance
          </button>
          <button className="p-4 border border-blue-100 bg-blue-50 rounded-lg text-blue-700 hover:bg-blue-100 transition font-medium text-left">
            Assess Assignments
          </button>
          <button className="p-4 border border-emerald-100 bg-emerald-50 rounded-lg text-emerald-700 hover:bg-emerald-100 transition font-medium text-left">
            Plan Timetable
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
