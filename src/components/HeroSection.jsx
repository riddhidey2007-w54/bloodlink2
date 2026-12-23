import React from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, Search, ShieldCheck, Clock, MapPin, Activity } from 'lucide-react';

export default function HeroSection({ stats }) {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <Activity size={15} /> College Blood Donor Network • Pan-India Location Support
          </div>
          <h1 className="hero-title">
            A Drop of Blood Can <span>Save a Life.</span>
          </h1>
          <p className="hero-subtitle">
            BloodLink connects verified college students, faculty volunteers, and
            emergency medical requests in seconds—making campus blood donor
            discovery fast, organized, and privacy-first.
          </p>

          <div className="hero-cta">
            <Link to="/register" className="btn btn-primary">
              <HeartHandshake size={18} /> Become a Donor
            </Link>
            <Link to="/find-donors" className="btn btn-secondary">
              <Search size={18} /> Find Blood Donors
            </Link>
          </div>

          <div className="hero-trust">
            <span>
              <ShieldCheck size={16} color="var(--success)" /> Consent-protected contacts
            </span>
            <span>
              <Clock size={16} color="var(--primary)" /> Rapid emergency alerts
            </span>
            <span>
              <MapPin size={16} color="var(--info)" /> All 28 States & 8 UTs
            </span>
          </div>
        </div>

        <div className="hero-visual" aria-label="BloodLink network preview">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <div>
              <span className="demo-pill">Live Demo Overview</span>
              <h3 style={{ margin: '8px 0 2px', fontSize: '1.15rem' }}>
                Campus Emergency Readiness
              </h3>
            </div>
            <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <rect width="48" height="48" rx="14" fill="#FEF2F2" />
              <path
                d="M24 10C24 10 14 21.2 14 28C14 33.52 18.48 38 24 38C29.52 38 34 33.52 34 28C34 21.2 24 10 24 10Z"
                fill="#C62828"
              />
              <path d="M24 22V31M19.5 26.5H28.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 18 }}>
            <div className="card" style={{ padding: 14, background: '#f8fafc' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--navy)' }}>
                {stats.availableDonors}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Available Donors (Demo)
              </div>
            </div>
            <div className="card" style={{ padding: 14, background: '#fef2f2' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary)' }}>
                {stats.pendingRequests}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--primary-dark)' }}>
                Active Requests (Demo)
              </div>
            </div>
          </div>

          <div className="alert alert-info" style={{ marginBottom: 0 }}>
            <ShieldCheck size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: '0.82rem' }}>
              <strong>Medical Safety Protocol:</strong> BloodLink facilitates
              rapid donor discovery. Final medical eligibility is always confirmed
              by licensed blood bank professionals.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
