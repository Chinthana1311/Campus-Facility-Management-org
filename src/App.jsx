import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import Settings from './pages/Settings';
import Infrastructure from './pages/admin/Infrastructure';
import Complaints from './pages/admin/Complaints';
import StudentDashboard from './pages/student/StudentDashboard';
import MaintenanceDashboard from './pages/maintenance/MaintenanceDashboard';
import { Maintenance, Transport, Security, Reports } from './pages/admin/Modules';

import Register from './pages/Register';
import MaintenanceRegister from './pages/MaintenanceRegister';
import LoginInfo from './pages/admin/LoginInfo';
import Profile from './pages/Profile';

function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/maintenance/register" element={<MaintenanceRegister />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/infrastructure" element={<Infrastructure />} />
        <Route path="/admin/maintenance" element={<Maintenance />} />
        <Route path="/admin/transport" element={<Transport />} />
        <Route path="/admin/security" element={<Security />} />
        <Route path="/admin/complaints" element={<Complaints />} />
        <Route path="/admin/reports" element={<Reports />} />
        <Route path="/admin/login-info" element={<LoginInfo />} />

        {/* Student Routes */}
        <Route path="/student/*" element={<StudentDashboard />} />

        {/* Maintenance Routes */}
        <Route path="/maintenance/*" element={<MaintenanceDashboard />} />

        {/* Shared Routes */}
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </AnimatePresence>
  );
}

export default App;
