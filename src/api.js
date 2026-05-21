import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true
});

export const initializeDatabase = () => axios.get('/init-db');

export const register = (username, password, email) => 
  api.post('/register', { username, password, email });

export const login = (username, password) => 
  api.post('/login', { username, password });

export const checkSession = () => api.get('/session');

export const logout = () => api.post('/logout');

export const addPackage = (name, description, price, vehicleType) => 
  api.post('/packages', { name, description, price, vehicle_type: vehicleType });


export const getPackages = (vehicleType) => {
  const params = vehicleType ? { vehicle_type: vehicleType } : {};
  return api.get('/packages', { params });
};

export const addVehicle = (license_plate, vehicle_type, vehicle_model, customer_name, customer_phone) => 
  api.post('/vehicles', { license_plate, vehicle_type, vehicle_model, customer_name, customer_phone });

export const getVehicles = () => api.get('/vehicles');

export const addPayment = (vehicle_id, package_id, amount, payment_method) => 
  api.post('/payments', { vehicle_id, package_id, amount, payment_method });

export const getPayments = () => api.get('/payments');

export const getWeeklyReport = () => api.get('/weekly-report');

export const getWeeklyVehicleReport = () => api.get('/weekly-vehicle-report');

export default api;
