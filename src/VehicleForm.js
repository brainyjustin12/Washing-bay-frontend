import React, { useState } from 'react';
import { addVehicle } from './api';

const VehicleForm = ({ onVehicleAdded }) => {
  const [formData, setFormData] = useState({
    license_plate: '',
    vehicle_type: '',
    vehicle_model: '',
    customer_name: '',
    customer_phone: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addVehicle(
        formData.license_plate,
        formData.vehicle_type,
        formData.vehicle_model,
        formData.customer_name,
        formData.customer_phone
      );
      alert('Vehicle added successfully!');
      setFormData({
        license_plate: '',
        vehicle_type: '',
        vehicle_model: '',
        customer_name: '',
        customer_phone: ''
      });
      if (onVehicleAdded) onVehicleAdded();
    } catch (err) {
      alert('Error adding vehicle: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-800 flex items-center space-x-3">
          <div className="bg-gradient-to-br from-brand-500 to-brand-600 p-2 rounded-xl shadow-md">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <span>Add New Vehicle</span>
        </h3>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-semibold mb-2">License Plate</label>
          <input
            type="text"
            value={formData.license_plate}
            onChange={(e) => setFormData({...formData, license_plate: e.target.value})}
            className="w-full px-4 py-3 border-2 border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all duration-300 bg-surface-50"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Vehicle Type</label>
          <select
            value={formData.vehicle_type}
            onChange={(e) => setFormData({...formData, vehicle_type: e.target.value})}
            className="w-full px-4 py-3 border-2 border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all duration-300 bg-surface-50"
            required
          >
            <option value="">Select Type</option>
            <option value="Sedan">Sedan</option>
            <option value="SUV">SUV</option>
            <option value="Truck">Truck</option>
            <option value="Van">Van</option>
            <option value="Motorcycle">Motorcycle</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Vehicle Model</label>
          <input
            type="text"
            value={formData.vehicle_model}
            onChange={(e) => setFormData({...formData, vehicle_model: e.target.value})}
            className="w-full px-4 py-3 border-2 border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all duration-300 bg-surface-50"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Customer Name</label>
          <input
            type="text"
            value={formData.customer_name}
            onChange={(e) => setFormData({...formData, customer_name: e.target.value})}
            className="w-full px-4 py-3 border-2 border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all duration-300 bg-surface-50"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Customer Phone</label>
          <input
            type="text"
            value={formData.customer_phone}
            onChange={(e) => setFormData({...formData, customer_phone: e.target.value})}
            className="w-full px-4 py-3 border-2 border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all duration-300 bg-surface-50"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span>Add Vehicle</span>
        </button>
      </form>
    </div>
  );
};

export default VehicleForm;
