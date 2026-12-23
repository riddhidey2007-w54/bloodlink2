import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, HeartHandshake, Stethoscope, Lock } from 'lucide-react';

export default function AboutPage() {
  return (
    <div>
      <div className="page-banner">
        <div className="container">
          <h1>About BloodLink</h1>
          <p>
            Connecting Donors. Saving Lives. A responsible, privacy-first college
            blood donor networking platform built for real-world campus
            emergencies.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 56 }}>
        <div className="two-col" style={{ marginBottom: 28 }}>
          <div className="card">
            <h2 style={{ fontSize: '1.35rem' }}>Our Mission</h2>
            <p style={{ color: 'var(--text-muted)' }}>
              During medical emergencies, students, faculty, and local families
              often rely on unorganized messages to locate blood donors.
              BloodLink replaces guesswork with a structured, searchable campus
              directory supporting all 28 Indian States and 8 Union Territories.
            </p>
            <div style={{ marginTop: 18, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/register" className="btn btn-primary">
                Become a Donor
              </Link>
              <Link to="/find-donors" className="btn btn-secondary">
                Find Donors
              </Link>
            </div>
          </div>

          <div className="card">
            <h2 style={{ fontSize: '1.35rem' }}>Core Safety & Ethics</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', gap: 10 }}>
                <Lock size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>
                  <strong>No Public Contact Exposure:</strong> Student IDs,
                  emails, and phone numbers are never shown publicly.
                </span>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <Stethoscope size={18} color="var(--info)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>
                  <strong>Medical Verification First:</strong> Only qualified
                  medical professionals confirm actual donation eligibility.
                </span>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <HeartHandshake size={18} color="var(--success)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>
                  <strong>Consent-Driven Connections:</strong> Donors control
                  their availability and consent at all times.
                </span>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <ShieldCheck size={18} color="var(--navy)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>
                  <strong>Backend-Ready Architecture:</strong> Built cleanly for
                  future migration to a secure database and authentication API.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
