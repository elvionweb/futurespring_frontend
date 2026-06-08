/**
 * Top Navigation Bar component
 * Mobile responsive with a hamburger menu
 */
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, School, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Academics', href: '/academics' },
    { name: 'Admissions', href: '/admissions' },
    { name: 'Events', href: '/events' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-blue-600 shadow-sm border-b border-gray-500 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 md:h-14">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2 text-indigo-600">
              <School className="h-8 w-8 text-white" />
              <span className="font-bold text-2xl tracking-tight text-gray-900">FutureSpring</span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`${
                  isActive(item.href)
                    ? 'text-yellow-400 font-semibold'
                    : 'text-gray-100 hover:text-indigo-600 hover:bg-gray-50'
                } px-3 py-2 rounded-md text-sm font-medium transition-colors`}
              >
                {item.name}
              </Link>
            ))}

            {user ? (
              <div className="flex items-center gap-4 border-l pl-6 border-gray-200">
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <User className="h-4 w-4 text-indigo-500" />
                  <span className="font-medium">{user.name}</span>
                </div>
                <button
                  onClick={logout}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-full text-sm font-medium transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-indigo-700 hover:bg-cyan-800 text-white px-6 py-2 rounded-full text-sm font-medium transition-colors shadow-sm shadow-indigo-200"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-100 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 bg-cyan-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={`${
                  isActive(item.href)
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                } block px-3 py-2 rounded-md text-base font-medium italic`}
              >
                {item.name}
              </Link>
            ))}
            {user ? (
              <button
                onClick={() => { logout(); setIsOpen(false); }}
                className="w-full text-left bg-gray-50 text-gray-800 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium mt-4"
              >
                Logout ({user.name})
              </button>
            ) : (
              <div className='flex justify-center mt-2'>
                <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-28 text-center bg-blue-600 text-white px-4 py-2 rounded-md text-base font-medium mt-4 focus:outline-none"
              >
                Sign In
              </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
