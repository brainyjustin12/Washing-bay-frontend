import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from './api';
import VehicleForm from './VehicleForm';
import PaymentForm from './PaymentForm';
import Reports from './Reports';

const Dashboard = ({ user, setAuth }) => {
  const [activeTab, setActiveTab] = useState('vehicles');
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      setAuth(null);
      navigate('/');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-surface-50 via-surface-100 to-surface-200">
      <nav className="bg-gradient-to-r from-brand-600 via-brand-500 to-accent-500 text-white p-4 shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-white/10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        </div>
        <div className="container mx-auto flex justify-between items-center relative z-10">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold">Washing Bay Management</h1>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm">Welcome, {user?.username}</span>
            <button
              onClick={handleLogout}
              className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-xl hover:bg-white/30 transition-all duration-300 font-semibold border border-white/30"
            >
              <span className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span>Logout</span>
              </span>
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto p-6">
        <div className="flex space-x-4 mb-8">
          <button
            onClick={() => setActiveTab('vehicles')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-md ${
              activeTab === 'vehicles'
                ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg transform scale-105'
                : 'bg-white text-gray-700 hover:bg-brand-50 hover:shadow-lg'
            }`}
          >
            <span className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
              </svg>
              <span>Add Vehicle</span>
            </span>
          </button>
          <button
            onClick={() => setActiveTab('payments')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-md ${
              activeTab === 'payments'
                ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg transform scale-105'
                : 'bg-white text-gray-700 hover:bg-brand-50 hover:shadow-lg'
            }`}
          >
            <span className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              <span>Record Payment</span>
            </span>
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-md ${
              activeTab === 'reports'
                ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg transform scale-105'
                : 'bg-white text-gray-700 hover:bg-brand-50 hover:shadow-lg'
            }`}
          >
            <span className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span>Weekly Reports</span>
            </span>
          </button>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-surface-200">
            {activeTab === 'vehicles' && <VehicleForm />}
            {activeTab === 'payments' && <PaymentForm />}
            {activeTab === 'reports' && <Reports />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
