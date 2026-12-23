import React from 'react';
import { Link } from 'react-router-dom';
import { Droplet, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-logo" style={{ color: '#ffffff', marginBottom: 12 }}>
              <span className="brand-icon" aria-hidden="true">
                <Droplet size={20} fill="currentColor" />
              </span>
              <span>
                BloodLink
                <span className="brand-tagline" style={{ color: '#94a3b8' }}>
                  Connecting Donors. Saving Lives.
                </span>
              </span>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#94a3b8', margin: '0 0 12px' }}>
              A campus-led healthcare network connecting verified voluntary blood donors
              with students, faculty, and emergency medical cases across India.
            </p>
            <span className="demo-pill" style={{ background: '#1e293b', color: '#cbd5e1', borderColor: '#334155' }}>
              Prototype Demo • LocalStorage Persistence
            </span>
          </div>

          <div>
            <h4>Platform</h4>
            <ul className="footer-links">
              <li><Link to="/find-donors">Find Blood Donors</Link></li>
              <li><Link to="/register">Become a Donor</Link></li>
              <li><Link to="/emergency-request">Emergency Request</Link></li>
              <li><Link to="/blood-directory">Blood Group Directory</Link></li>
              <li><Link to="/camps">Donation Camps</Link></li>
            </ul>
          </div>

          <div>
            <h4>Portals & Info</h4>
            <ul className="footer-links">
              <li><Link to="/donor-dashboard">Donor Dashboard</Link></li>
              <li><Link to="/admin-dashboard">Admin Dashboard</Link></li>
              <li><Link to="/about">About BloodLink</Link></li>
              <li><Link to="/contact">Contact & Support</Link></li>
              <li><Link to="/login">Login / Sign Up</Link></li>
            </ul>
          </div>

          <div>
            <h4>Campus Helpdesk</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={15} /> Student Welfare Block, Kolkata, WB
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={15} /> helpdesk@bloodlink.edu (Demo)
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={15} /> +91 33 2400 0000 (Demo)
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} BloodLink – College Blood Donor Network.</span>
          <span>
            Medical Notice: Final donor eligibility is always determined by qualified
            medical professionals at licensed blood banks.
          </span>
        </div>
      </div>
    </footer>
  );
}
