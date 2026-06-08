import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DashboardRedirect = () => {
  const { user } = useAuth();
  
  if (!user) return <Navigate to="/login" replace />;
  
  switch(user.role) {
    case 'Admin': return <Navigate to="/dashboard/admin" replace />;
    case 'Teacher': return <Navigate to="/dashboard/teacher" replace />;
    case 'Student': return <Navigate to="/dashboard/student" replace />;
    case 'Parent': return <Navigate to="/dashboard/parent" replace />;
    default: return <Navigate to="/login" replace />;
  }
};

export default DashboardRedirect;
