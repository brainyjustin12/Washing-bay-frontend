import React, { useState, useEffect } from 'react';
import { addPayment, getVehicles, getPackages } from './api';

const packageCategoryByVehicleType = {
  sedan: 'small',
  motorcycle: 'small',
  suv: 'medium',
  van: 'medium',
  truck: 'big'
};

const getUniquePackages = (packageList) => {
  const seen = new Set();

  return packageList.filter((pkg) => {
    const key = `${pkg.vehicle_type}-${pkg.name}-${pkg.price}`;
    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
};

const PaymentForm = ({ onPaymentAdded }) => {
  const [formData, setFormData] = useState({
    vehicle_id: '',
    package_id: '',
    amount: '',
    payment_method: ''
  });
  const [vehicles, setVehicles] = useState([]);
  const [allPackages, setAllPackages] = useState([]);
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    fetchVehicles();
    fetchAllPackages();
  }, []);

  const fetchVehicles = async () => {
    try {
      const vehiclesRes = await getVehicles();
      setVehicles(vehiclesRes.data);
    } catch (err) {
      console.error('Error fetching vehicles:', err);
    }
  };

  const fetchAllPackages = async () => {
    try {
      const packagesRes = await getPackages();
      const uniquePackages = getUniquePackages(packagesRes.data);
      setAllPackages(uniquePackages);
      setPackages(uniquePackages);
    } catch (err) {
      console.error('Error fetching all packages:', err);
      setAllPackages([]);
      setPackages([]);
    }
  };

  const fetchPackagesByVehicleType = async (vehicleType) => {
    if (!vehicleType) {
      setPackages(allPackages);
      return;
    }

    try {
      const normalizedVehicleType = vehicleType?.trim().toLowerCase();
      const packageCategory = packageCategoryByVehicleType[normalizedVehicleType] || normalizedVehicleType;
      const packagesRes = await getPackages(packageCategory);
      setPackages(getUniquePackages(packagesRes.data));
    } catch (err) {
      console.error('Error fetching packages:', err);
      setPackages([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addPayment(
        formData.vehicle_id,
        formData.package_id,
        formData.amount,
        formData.payment_method
      );
      alert('Payment recorded successfully!');
      setFormData({
        vehicle_id: '',
        package_id: '',
        amount: '',
        payment_method: ''
      });
      if (onPaymentAdded) onPaymentAdded();
    } catch (err) {
      alert('Error recording payment: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-800 flex items-center space-x-3">
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-2 rounded-xl shadow-md">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <span>Record Payment</span>
        </h3>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Vehicle</label>
          <select
            value={formData.vehicle_id}
            onChange={(e) => {
              const selectedVehicle = vehicles.find(v => v.id === parseInt(e.target.value));
              const vehicleType = selectedVehicle ? selectedVehicle.vehicle_type : '';
              fetchPackagesByVehicleType(vehicleType);
              setFormData({
                ...formData,
                vehicle_id: e.target.value,
                package_id: '',
                amount: ''
              });
            }}
            className="w-full px-4 py-3 border-2 border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all duration-300 bg-surface-50"
            required
          >
            <option value="">Select Vehicle</option>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {v.license_plate} - {v.customer_name} ({v.vehicle_type})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Package</label>
          <select
            value={formData.package_id}
            onChange={(e) => {
              const selectedPackage = packages.find(p => p.id === parseInt(e.target.value));
              setFormData({
                ...formData,
                package_id: e.target.value,
                amount: selectedPackage ? selectedPackage.price : ''
              });
            }}
            className="w-full px-4 py-3 border-2 border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all duration-300 bg-surface-50"
            required
          >
            <option value="">Select Package</option>
            {packages.map((pkg) => (
              <option key={pkg.id} value={pkg.id}>
                {pkg.name} - RWF {pkg.price} ({pkg.vehicle_type})
              </option>
            ))}
          </select>
          {!formData.vehicle_id && packages.length > 0 && (
            <p className="mt-2 text-sm text-gray-500">
              Pick a vehicle to narrow the package list automatically.
            </p>
          )}
          {formData.vehicle_id && packages.length === 0 && (
            <p className="mt-2 text-sm text-amber-600">
              No packages found for this vehicle type yet.
            </p>
          )}
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Amount (RWF)</label>
          <input
            type="number"
            step="0.01"
            value={formData.amount}
            onChange={(e) => setFormData({...formData, amount: e.target.value})}
            className="w-full px-4 py-3 border-2 border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all duration-300 bg-surface-50"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Payment Method</label>
          <select
            value={formData.payment_method}
            onChange={(e) => setFormData({...formData, payment_method: e.target.value})}
            className="w-full px-4 py-3 border-2 border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all duration-300 bg-surface-50"
            required
          >
            <option value="">Select Method</option>
            <option value="Cash">Cash</option>
            <option value="Credit Card">Credit Card</option>
            <option value="Debit Card">Debit Card</option>
            <option value="Mobile Payment">Mobile Payment</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-brand-500 to-brand-600 text-white py-3 rounded-xl hover:from-brand-600 hover:to-brand-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Record Payment</span>
        </button>
      </form>
    </div>
  );
};

export default PaymentForm;
