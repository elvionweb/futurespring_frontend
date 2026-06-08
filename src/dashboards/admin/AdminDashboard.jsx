import React, { useState, useEffect } from 'react';
import { Users, GraduationCap, DollarSign, Calendar } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { userService } from '../../services/userService';
import { studentService } from '../../services/studentService';
import { eventService } from '../../services/eventService';
import Loader from '../../components/Loader';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ users: 0, students: 0, events: 0 });
  const [loading, setLoading] = useState(true);

  // Example mocked revenue data for the chart since we don't have a specific historical fee endpoint yet
  // However, in a real app, this would be computed by mapping over all recent Fee entries.
  const revenueData = [
    { name: 'Jan', revenue: 4000 },
    { name: 'Feb', revenue: 3000 },
    { name: 'Mar', revenue: 5000 },
    { name: 'Apr', revenue: 4500 },
    { name: 'May', revenue: 6000 },
    { name: 'Jun', revenue: 5500 },
  ];

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [usersReq, studentsReq, eventsReq] = await Promise.all([
          userService.getAllUsers(),
          studentService.getAllStudents(1, 10000).then(res => res.students),
          eventService.getAllEvents()
        ]);
        
        setStats({
          users: usersReq.length,
          students: studentsReq.length,
          events: eventsReq.length
        });
      } catch (error) {
        console.error("Failed to load analytics", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-4 md:space-y-6">
      <h1 className="text-2xl font-bold text-blue-700 italic">Admin Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Users" value={stats.users} icon={<Users size={24} />} colorClass="bg-blue-500" trend={12} />
        <StatCard title="Enrolled Students" value={stats.students} icon={<GraduationCap size={24} />} colorClass="bg-blue-500" trend={5} />
        <StatCard title="Upcoming Events" value={stats.events} icon={<Calendar size={24} />} colorClass="bg-amber-500" />
        <StatCard title="Monthly Revenue" value="₦45,200" icon={<DollarSign size={24} />} colorClass="bg-emerald-500" trend={8} />
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold text-blue-700 mb-6">Revenue Analytics</h2>
        <div className="w-full mt-4">
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `₦${value}`} />
              <Tooltip formatter={(value) => [`₦${value}`, 'Revenue']} />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
