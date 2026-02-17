import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import Settings from './pages/Settings';
import Infrastructure from './pages/admin/Infrastructure';
import Complaints from './pages/admin/Complaints';
import StudentDashboard from './pages/student/StudentDashboard';
import { Maintenance, Transport, Security, Reports } from './pages/admin/Modules';

import Register from './pages/Register';

function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/infrastructure" element={<Infrastructure />} />
        <Route path="/admin/maintenance" element={<Maintenance />} />
        <Route path="/admin/transport" element={<Transport />} />
        <Route path="/admin/security" element={<Security />} />
        <Route path="/admin/complaints" element={<Complaints />} />
        <Route path="/admin/reports" element={<Reports />} />

        {/* Student Routes */}
        <Route path="/student/*" element={<StudentDashboard />} />

        {/* Shared Routes */}
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={<div style={{ padding: '2rem' }}><h1>Profile</h1></div>} />
      </Routes>
    </AnimatePresence>
  );
}

export default App;
