import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Droplet, Menu, X, ShieldAlert, User } from 'lucide-react';
import NotificationCentre from './NotificationCentre';
import { useBloodLink } from '../context/BloodLinkContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/find-donors', label: 'Find Donors' },
  { to: '/register', label: 'Become a Donor' },
  { to: '/emergency-request', label: 'Emergency Request' },
  { to: '/blood-directory', label: 'Blood Directory' },
  { to: '/camps', label: 'Camps' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currentUser } = useBloodLink();

  const dashboardPath =
    currentUser?.role === 'admin' ? '/admin-dashboard' : '/donor-dashboard';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
          <span className="brand-icon" aria-hidden="true">
            <Droplet size={20} fill="currentColor" />
          </span>
          <span>
            BloodLink
            <span className="brand-tagline">Connecting Donors. Saving Lives.</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <NotificationCentre />

          <Link
            to={dashboardPath}
            className="btn btn-sm btn-secondary btn-hide-mobile"
            title="Open Dashboard"
          >
            <User size={15} />
            {currentUser?.role === 'admin' ? 'Admin' : 'Dashboard'}
          </Link>

          <Link to="/login" className="btn btn-sm btn-primary btn-hide-mobile">
            {currentUser?.isAuthenticated ? 'Account' : 'Login'}
          </Link>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
        <NavLink
          to="/donor-dashboard"
          onClick={() => setMobileOpen(false)}
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
        >
          Donor Dashboard
        </NavLink>
        <NavLink
          to="/admin-dashboard"
          onClick={() => setMobileOpen(false)}
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
        >
          Admin Dashboard
        </NavLink>
        <NavLink
          to="/contact"
          onClick={() => setMobileOpen(false)}
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
        >
          Contact Us
        </NavLink>
        <Link
          to="/login"
          onClick={() => setMobileOpen(false)}
          className="btn btn-primary"
          style={{ marginTop: 6 }}
        >
          <ShieldAlert size={16} /> Login / Role Switcher
        </Link>
      </div>
    </header>
  );
}
