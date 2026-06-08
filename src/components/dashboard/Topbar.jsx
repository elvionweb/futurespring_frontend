import React from 'react';
import { Menu, LogOut, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Topbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-blue-50 shadow-sm border-b border-gray-300 z-10">
      <div className="flex justify-between items-center h-16 px-4 sm:px-6 lg:px-8">

        {/* Mobile menu button */}
        <button
          onClick={toggleSidebar}
          className="p-2 mr-2 text-gray-700 rounded-md hover:bg-gray-100 lg:hidden focus:outline-none"
        >
          <Menu className="h-7 w-7" />
        </button>

        <div className="flex-1">
          <h2 className="text-xl font-semibold text-gray-800 hidden sm:block">Dashboard</h2>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex flex-col text-right hidden sm:block">
            <span className="text-sm font-bold text-blue-600 leading-tight">{user?.name} </span>
            <span className="text-xs text-gray-700 font-medium">{user?.role}</span>
          </div>

          <div className="h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center text-blue-700">
            <User size={20} />
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-red-600 transition-colors pl-4 border-l border-gray-200"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
