import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from './Loader';

/**
 * Higher Order Component to protect routes based on authentication and role
 * @param {Array} allowedRoles - Array of roles that can access the route
 */
const ProtectedRoute = ({ allowedRoles = [] }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader fullScreen={true} />;
  }

  // Not logged in -> Redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Logged in but wrong role -> Redirect to their respective dashboard
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    // Basic fallback routing
    switch(user.role) {
      case 'Admin': return <Navigate to="/dashboard/admin" replace />;
      case 'Teacher': return <Navigate to="/dashboard/teacher" replace />;
      case 'Student': return <Navigate to="/dashboard/student" replace />;
      case 'Parent': return <Navigate to="/dashboard/parent" replace />;
      default: return <Navigate to="/login" replace />;
    }
  }

  // Authorized
  return <Outlet />;
};

export default ProtectedRoute;
