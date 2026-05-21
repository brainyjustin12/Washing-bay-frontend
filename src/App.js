import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
import Dashboard from './Dashboard';
import { checkSession, initializeDatabase, addPackage } from './api';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      // Initialize database and tables
      await initializeDatabase();

      // Add default packages if they don't exist (seed per vehicle_type for dropdown filtering)

      await addPackage('Basic Wash', 'Exterior wash and dry', 2000, 'small');
      await addPackage('Special Package', 'Exterior and interior cleaning', 3500, 'small');
      await addPackage('VIP Package', 'Full service including wax and detailing', 9000, 'small');

      await addPackage('Basic Wash', 'Exterior wash and dry', 3000, 'medium');
      await addPackage('Special Package', 'Exterior and interior cleaning', 5000, 'medium');
      await addPackage('VIP Package', 'Full service including wax and detailing', 12000, 'medium');

      await addPackage('Basic Wash', 'Exterior wash and dry', 4000, 'big');
      await addPackage('Special Package', 'Exterior and interior cleaning', 7000, 'big');
      await addPackage('VIP Package', 'Full service including wax and detailing', 15000, 'big');

      // Check session
      const response = await checkSession();
      if (response.data.authenticated) {
        setUser(response.data.user);
      }
    } catch (err) {
      console.error('Initialization error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
        <div className="text-white text-2xl font-bold">Loading...</div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={user ? <Navigate to="/dashboard" /> : <Login setAuth={setUser} />} 
        />
        <Route 
          path="/dashboard" 
          element={user ? <Dashboard user={user} setAuth={setUser} /> : <Navigate to="/" />} 
        />
      </Routes>
    </Router>
  );
}

export default App;
