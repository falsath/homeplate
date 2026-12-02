
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Register } from './pages/Register';
import { VerifyOtp } from './pages/VerifyOtp';
import { Login } from './pages/Login';
import { ForgotPassword } from './pages/ForgotPassword';
import { ResetPassword } from './pages/ResetPassword';

const Home: React.FC = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };


  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-md max-w-md w-full text-center border border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to HomePlate</h1>
        <p className="text-gray-600 mb-4">Hello, {user.name || 'User'}!</p>
        <span className="inline-block bg-amber-100 text-amber-800 text-xs px-2.5 py-1 rounded-full font-medium mb-6">
          Role: {user.role || 'customer'}
        </span>
        <button
          onClick={handleLogout}
          className="w-full py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg text-sm transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="*" element={<Navigate to="/register" replace />} />
       
      </Routes>
    </BrowserRouter>
  );
};

export default App;