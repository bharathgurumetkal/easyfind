import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const ADMIN_URL = import.meta.env.VITE_ADMIN_URL || 'http://localhost:5174';

const RoleSelect = () => {
  const { loginAsDemo } = useAuth();
  const navigate = useNavigate();

  const handleStudent = () => {
    loginAsDemo('student');
    navigate('/dashboard', { replace: true });
  };

  const handleAdmin = () => {
    // Open admin frontend in a new tab / same tab
    window.open(ADMIN_URL, '_blank');
  };

  return (
    <div className="min-h-[100dvh] bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900 flex flex-col justify-center items-center px-4 py-12 relative">
      {/* Animated background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500 opacity-20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500 opacity-20 rounded-full blur-3xl animate-pulse delay-300" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-indigo-400 opacity-10 rounded-full blur-2xl" />
      </div>

      <div className="relative z-10 w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <img
              src="https://res.cloudinary.com/dxql68kht/image/upload/fl_preserve_transparency/v1744206896/Screenshot_2025-04-09_191750_kml7qq.jpg?_s=public-apps"
              alt="EasyFind Logo"
              className="h-16 w-auto drop-shadow-xl"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-3">
            Welcome to <span className="text-blue-300">EasyFind</span>
          </h1>
          <p className="text-blue-200 text-lg max-w-xl mx-auto">
            Your campus Lost &amp; Found platform. Select your role to get started — no login required.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 text-sm font-semibold px-4 py-1.5 rounded-full">
            <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse inline-block" />
            DEMO MODE — Pre-loaded with sample data
          </div>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* Student Card */}
          <div
            id="role-select-student"
            role="button"
            tabIndex={0}
            onClick={handleStudent}
            onKeyDown={(e) => e.key === 'Enter' && handleStudent()}
            className="group relative bg-white rounded-2xl p-8 text-left transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/30 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-xl flex flex-col cursor-pointer"
          >
            <div className="flex items-start gap-4 mb-5">
              <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform">
                🎓
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900 mb-1">Student</h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Report found items, search for lost belongings, and get notified when your items are located.
                </p>
              </div>
            </div>

            <div className="space-y-3 flex-grow mb-8">
              {['Report a found item', 'Search lost items', 'Notify if lost', 'View your reports'].map((feat) => (
                <div key={feat} className="flex items-center gap-2 text-gray-700 text-sm">
                  <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {feat}
                </div>
              ))}
            </div>

            <div className="mt-auto flex items-center gap-2 bg-blue-600 text-white font-bold text-sm px-6 py-3.5 rounded-xl w-full justify-center group-hover:bg-blue-700 transition-all shadow-lg active:scale-95">
              Continue as Student
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </div>
          </div>

          {/* Admin Card */}
          <div
            id="role-select-admin"
            role="button"
            tabIndex={0}
            onClick={handleAdmin}
            onKeyDown={(e) => e.key === 'Enter' && handleAdmin()}
            className="group relative bg-white rounded-2xl p-8 text-left transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-green-500/30 focus:outline-none focus:ring-2 focus:ring-green-400 shadow-xl flex flex-col cursor-pointer"
          >
            <div className="flex items-start gap-4 mb-5">
              <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform">
                🛡️
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900 mb-1">Admin / Security</h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Manage items, approve submissions, assign claimed items, and oversee all campus operations.
                </p>
              </div>
            </div>

            <div className="space-y-3 flex-grow mb-8">
              {['Approve/reject items', 'Upload found items', 'Assign to students', 'Edit item details'].map((feat) => (
                <div key={feat} className="flex items-center gap-2 text-gray-700 text-sm">
                  <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {feat}
                </div>
              ))}
            </div>

            <div className="mt-auto flex items-center gap-2 bg-green-600 text-white font-bold text-sm px-6 py-3.5 rounded-xl w-full justify-center group-hover:bg-green-700 transition-all shadow-lg active:scale-95">
              Open Admin Panel
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-white/50 text-sm mt-12 mb-4">
          This is a demo environment. All data is pre-seeded and simulated.
        </p>
      </div>
    </div>
  );
};

export default RoleSelect;
