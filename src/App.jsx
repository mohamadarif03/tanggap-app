import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

import AdminLayout from './layouts/AdminLayout';

import Dashboard from './pages/admin/Dashboard';
import Inventory from './pages/admin/Inventory';
import SosList from './pages/admin/SosList';
import Verification from './pages/admin/Verification';
import MapManager from './pages/admin/MapManager';
import SosDetail from './pages/admin/SosDetail';
import LandingPage from './pages/public/Landing';
import Emergency from './pages/public/Emergency';
import Logistics from './pages/public/Logistic';
import AboutPage from './pages/public/About';
import Contact from './pages/public/Contact';
import Login from './pages/public/Login';
import OTP from './pages/public/OTP';
import Profile from './pages/public/Profile';
import ForgotPassword from './pages/public/ForgotPassword';
import Register from './pages/public/Register';
import Terms from './pages/public/Terms';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/syarat-ketentuan" element={<Terms />} />
        <Route path="/OTP" element={<OTP />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/lupa-password" element={<ForgotPassword />} />
        
        <Route path="/" element={<LandingPage />} />
        <Route path="/darurat" element={<Emergency />} />
        <Route path="/kontak" element={<Contact />} />
        <Route path="/logistik" element={<Logistics />} />
        <Route path="/tentang-kami" element={<AboutPage />} />
        <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />

          <Route path="dashboard" element={<Dashboard />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="verification" element={<Verification />} />
          <Route path="sos/:id" element={<SosDetail />} />
          <Route path="map" element={<MapManager />} />
          <Route path="sos" element={<SosList />} />

        </Route>

        <Route path="*" element={<div>Halaman tidak ditemukan</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;