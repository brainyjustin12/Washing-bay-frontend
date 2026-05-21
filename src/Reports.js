import React, { useState, useEffect } from 'react';
import { getWeeklyReport, getWeeklyVehicleReport, getPayments } from './api';

const formatReportDate = (dateValue) => new Date(dateValue).toLocaleDateString();

const Reports = () => {
  const [paymentReport, setPaymentReport] = useState([]);
  const [vehicleReport, setVehicleReport] = useState([]);
  const [recentPayments, setRecentPayments] = useState([]);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const [paymentRes, vehicleRes, paymentsRes] = await Promise.all([
        getWeeklyReport(),
        getWeeklyVehicleReport(),
        getPayments()
      ]);
      setPaymentReport(paymentRes.data);
      setVehicleReport(vehicleRes.data);
      setRecentPayments(paymentsRes.data);
    } catch (err) {
      console.error('Error fetching reports:', err);
    }
  };

  const totalWeeklyVehicles = vehicleReport.reduce((sum, item) => sum + item.vehicle_count, 0);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end mb-2 print:hidden">
        <button
          onClick={handlePrint}
          className="bg-gradient-to-r from-brand-500 to-brand-600 text-white px-5 py-2 rounded-xl hover:from-brand-600 hover:to-brand-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          <span>Print Report</span>
        </button>
      </div>

      <div id="printable-report" className="space-y-6">
      <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-surface-200">
        <h3 className="text-2xl font-bold mb-4 text-gray-800 flex items-center space-x-3">
          <div className="bg-gradient-to-br from-accent-500 to-purple-600 p-2 rounded-xl shadow-md">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <span>Weekly Summary</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-brand-50 to-brand-100 p-5 rounded-xl border border-brand-200">
            <p className="text-brand-700 font-semibold flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
              </svg>
              <span>Total Vehicles (7 Days)</span>
            </p>
            <p className="text-3xl font-bold text-brand-600 mt-2">{totalWeeklyVehicles}</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-5 rounded-xl border border-green-200">
            <p className="text-green-700 font-semibold flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Revenue Data Available</span>
            </p>
            <p className="text-3xl font-bold text-green-600 mt-2">{paymentReport.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-surface-200">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Daily Revenue (Last 7 Days)</h3>
        {paymentReport.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-surface-100 to-surface-200">
                <tr>
                  <th className="px-4 py-3 text-left text-gray-700 font-semibold">Date</th>
                  <th className="px-4 py-3 text-left text-gray-700 font-semibold">Transactions</th>
                  <th className="px-4 py-3 text-left text-gray-700 font-semibold">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {paymentReport.map((item, index) => (
                  <tr key={index} className="border-b">
                    <td className="px-4 py-2">{formatReportDate(item.date)}</td>
                    <td className="px-4 py-2">{item.transaction_count}</td>
                    <td className="px-4 py-2 font-semibold">RWF {parseFloat(item.total_amount).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">No payment data available</p>
        )}
      </div>

      <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-surface-200">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Daily Vehicle Count (Last 7 Days)</h3>
        {vehicleReport.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-surface-100 to-surface-200">
                <tr>
                  <th className="px-4 py-3 text-left text-gray-700 font-semibold">Date</th>
                  <th className="px-4 py-3 text-left text-gray-700 font-semibold">Vehicles</th>
                </tr>
              </thead>
              <tbody>
                {vehicleReport.map((item, index) => (
                  <tr key={index} className="border-b">
                    <td className="px-4 py-2">{formatReportDate(item.date)}</td>
                    <td className="px-4 py-2 font-semibold">{item.vehicle_count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">No vehicle data available</p>
        )}
      </div>

      <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-surface-200">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Recent Payments</h3>
        {recentPayments.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-surface-100 to-surface-200">
                <tr>
                  <th className="px-4 py-3 text-left text-gray-700 font-semibold">Date</th>
                  <th className="px-4 py-3 text-left text-gray-700 font-semibold">License Plate</th>
                  <th className="px-4 py-3 text-left text-gray-700 font-semibold">Customer</th>
                  <th className="px-4 py-3 text-left text-gray-700 font-semibold">Package</th>
                  <th className="px-4 py-3 text-left text-gray-700 font-semibold">Amount</th>
                  <th className="px-4 py-3 text-left text-gray-700 font-semibold">Method</th>
                </tr>
              </thead>
              <tbody>
                {recentPayments.slice(0, 10).map((payment) => (
                  <tr key={payment.id} className="border-b border-surface-200 hover:bg-surface-50 transition-colors">
                    <td className="px-4 py-3 text-gray-600">{new Date(payment.payment_date).toLocaleDateString()}</td>
                    <td className="px-4 py-2">{payment.license_plate}</td>
                    <td className="px-4 py-2">{payment.customer_name}</td>
                    <td className="px-4 py-2">{payment.package_name}</td>
                    <td className="px-4 py-2 font-semibold">RWF {parseFloat(payment.amount).toFixed(2)}</td>
                    <td className="px-4 py-2">{payment.payment_method}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">No payment records available</p>
        )}
      </div>
      </div>
    </div>
  );
};

export default Reports;
