/**
 * Layout strictly used for Authentication pages (Login/Register)
 */
import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { School } from 'lucide-react';

const AuthLayout = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link to="/" className="inline-flex items-center justify-center gap-2 text-indigo-600 hover:text-indigo-500 mb-6 font-bold text-3xl transition-colors">
          <School size={36} />
          FutureSpring
        </Link>
      </div>
      <div className="sm:mx-auto sm:w-full sm:max-w-md w-full">
        <div className="bg-white py-8 px-4 shadow-xl shadow-gray-200/50 sm:rounded-2xl sm:px-10 border border-gray-100">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
