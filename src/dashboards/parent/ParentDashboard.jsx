import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { studentService } from '../../services/studentService';
import StatCard from '../../components/dashboard/StatCard';
import { Users, AlertCircle, BookOpen } from 'lucide-react';
import Loader from '../../components/Loader';
import { Link } from 'react-router-dom';

const ParentDashboard = () => {
  const { user } = useAuth();
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchChildren = async () => {
      try {
        const allStudents = (await studentService.getAllStudents(1, 10000)).students;
        const myChildren = allStudents.filter(s => s.parentId?._id === user._id || s.parentId === user._id);
        setChildren(myChildren);
      } catch (err) {
        console.error('Failed fetching children', err);
      } finally {
        setLoading(false);
      }
    };
    fetchChildren();
  }, [user]);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-blue-700">Parent Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome, {user?.name}. Manage your children's academics and fees.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Linked Children" value={children.length} icon={<Users size={24} />} colorClass="bg-indigo-500" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Children Overview</h2>
        {children.length === 0 ? (
          <div className="bg-amber-50 p-4 rounded-lg flex items-start gap-3 border border-amber-100 text-amber-800">
            <AlertCircle className="mt-0.5 shrink-0" /> 
            <p>No children linked to your account. Please contact the school administrator to verify admission records.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {children.map(child => (
              <div key={child._id} className="border border-gray-200 rounded-lg p-5 flex flex-col justify-between hover:shadow-md transition">
                <div>
                  <h3 className="font-bold text-gray-900 text-xl">{child.userId?.name || 'Unnamed Student'}</h3>
                  <p className="text-sm text-gray-500 mt-1">Class: {child.class} {child.section}</p>
                  <p className="text-sm text-gray-500">Admission No: {child.admissionNumber}</p>
                </div>
                <div className="mt-6 flex gap-3">
                  <Link to="/dashboard/parent/performance" className="text-sm text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-md hover:bg-indigo-100 font-medium">View Performance</Link>
                  <Link to="/dashboard/parent/fees" className="text-sm text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-md hover:bg-emerald-100 font-medium">Pay Fees</Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ParentDashboard;
