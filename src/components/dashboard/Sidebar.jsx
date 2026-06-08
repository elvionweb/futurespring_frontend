import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Users, UserPlus, BookOpen, Clock, FileText, 
  Settings, CreditCard, BarChart2, Briefcase, 
  GraduationCap, Calendar, DownloadCloud, Home,
  CalendarDays, CheckSquare, Award, Upload
} from 'lucide-react';

const Sidebar = ({ isMobileOpen, setIsMobileOpen }) => {
  const { user } = useAuth();
  const location = useLocation();

  // Role-based links mapping
  const roleLinks = {
    Admin: [
      { name: 'Overview', path: '/dashboard/admin', icon: <BarChart2 size={20} /> },
      { name: 'User Management', path: '/dashboard/admin/users', icon: <Users size={20} /> },
      { name: 'Student Management', path: '/dashboard/admin/students', icon: <GraduationCap size={20} /> },
      { name: 'Fee Management', path: '/dashboard/admin/fees', icon: <CreditCard size={20} /> },
      { name: 'Payroll', path: '/dashboard/admin/payroll', icon: <Briefcase size={20} /> },
      { name: 'Event Management', path: '/dashboard/admin/events', icon: <Calendar size={20} /> },
      { name: 'Total Students', path: '/dashboard/admin/totalstudents', icon: <Users size={20} /> }
    ],
    Teacher: [
      { name: 'Overview', path: '/dashboard/teacher', icon: <Home size={20} /> },
      { name: 'My Timetable', path: '/dashboard/teacher/timetable', icon: <CalendarDays size={20} /> },
      { name: 'Mark Attendance', path: '/dashboard/teacher/attendance', icon: <CheckSquare size={20} /> },
      { name: 'Enter continuous Assessment Grades', path: '/dashboard/teacher/grades', icon: <GraduationCap size={20} /> },
      { name: 'Form Master Duties', path: '/dashboard/teacher/psychomotor-grades', icon: <Award size={20} /> },
      { name: 'Upload Materials', path: '/dashboard/teacher/materials', icon: <Upload size={20} /> }
    ],
    Student: [
      { name: 'Overview', path: '/dashboard/student', icon: <Home size={20} /> },
      { name: 'My Grades', path: '/dashboard/student/grades', icon: <FileText size={20} /> },
      { name: 'Print Report Card', path: '/dashboard/student/report-card', icon: <Award size={20} /> },
      { name: 'My Attendance', path: '/dashboard/student/attendance', icon: <Clock size={20} /> },
      { name: 'My Fees', path: '/dashboard/student/fees', icon: <CreditCard size={20} /> },
      { name: 'Study Materials', path: '/dashboard/student/materials', icon: <BookOpen size={20} /> }
    ],
    Parent: [
      { name: 'Overview', path: '/dashboard/parent', icon: <Home size={20} /> },
      { name: 'Child Performance', path: '/dashboard/parent/performance', icon: <GraduationCap size={20} /> },
      { name: 'Fee Payments', path: '/dashboard/parent/fees', icon: <CreditCard size={20} /> }
    ]
  };

  const links = roleLinks[user?.role] || [];

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div 
          className="lg:hidden fixed inset-0 z-20 bg-gray-900 bg-[url('/BB2.jpg')] bg-cover bg-center bg-opacity-50 transition-opacity"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar component */}
      <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-indigo-900 text-white transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex items-center justify-center h-20 border-b border-blue-800">
          <h1 className="text-2xl font-bold tracking-tight italic">FutureSpring</h1>
        </div>

        <nav className="mt-4 px-4 space-y-2">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileOpen(false)}
                className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-blue-600 text-white' 
                    : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                }`}
              >
                {link.icon}
                <span className="ml-3 text-sm font-medium">{link.name}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
