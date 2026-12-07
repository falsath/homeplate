import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

export const AdminProtectedRoute: React.FC = () => {
  const token = localStorage.getItem('adminToken');
  const adminUserData = localStorage.getItem('adminUser');

  if (!token || !adminUserData) {
    return <Navigate to="/admin/login" replace />;
  }

  try {
    const user = JSON.parse(adminUserData);
    if (user.role !== 'admin') {
      return <Navigate to="/admin/login" replace />;
    }
  } catch {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
};