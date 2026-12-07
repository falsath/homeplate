import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    navigate('/admin/login');
  };

  return (
    <div className="flex h-screen bg-gray-100">
    {/* sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col justify-between">
        <div>
          {/* Logo & Header */}
          <div className="p-6 border-b border-gray-800">
            <h1 className="text-xl font-bold tracking-wider text-orange-500">HomePlate</h1>
            <p className="text-xs text-gray-400 mt-1">Admin Panel</p>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-2">
            <NavLink
              to="/admin/users"
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-orange-600 text-white shadow'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`
              }
            >
              Customers
            </NavLink>

            <NavLink
              to="/admin/home-cooks"
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-orange-600 text-white shadow'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`
              }
            >
              Home Cooks
            </NavLink>
          </nav>
        </div>

        {/* Logout Button */}
        <div className="p-4 border-t border-gray-800">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2.5 text-sm font-medium text-red-400 bg-gray-800 rounded-lg hover:bg-red-600 hover:text-white transition cursor-pointer"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content View */}
      <main className="flex-1 overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  );
};