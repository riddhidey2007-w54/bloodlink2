import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Siren } from 'lucide-react';
import { BloodLinkProvider } from './context/BloodLinkContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import RegisterDonorPage from './pages/RegisterDonorPage';
import FindDonorsPage from './pages/FindDonorsPage';
import EmergencyRequestPage from './pages/EmergencyRequestPage';
import BloodDirectoryPage from './pages/BloodDirectoryPage';
import DonorDashboardPage from './pages/DonorDashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import CampsPage from './pages/CampsPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';

export default function App() {
  return (
    <BloodLinkProvider>
      <BrowserRouter>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/register" element={<RegisterDonorPage />} />
              <Route path="/find-donors" element={<FindDonorsPage />} />
              <Route path="/emergency-request" element={<EmergencyRequestPage />} />
              <Route path="/blood-directory" element={<BloodDirectoryPage />} />
              <Route path="/donor-dashboard" element={<DonorDashboardPage />} />
              <Route path="/admin-dashboard" element={<AdminDashboardPage />} />
              <Route path="/camps" element={<CampsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>

          <Link
            to="/emergency-request"
            className="btn btn-primary mobile-emergency-fab"
            aria-label="Quick Emergency Blood Request"
          >
            <Siren size={18} /> Emergency
          </Link>

          <Footer />
        </div>
      </BrowserRouter>
    </BloodLinkProvider>
  );
}
