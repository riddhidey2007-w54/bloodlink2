import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Siren,
  HeartHandshake,
  Droplets,
  ArrowRight,
  ShieldCheck,
  Clock,
  Quote,
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import { DashboardStatCard } from '../components/DashboardCards';
import { useBloodLink } from '../context/BloodLinkContext';
import { BLOOD_GROUPS, SAMPLE_TESTIMONIALS } from '../data/demoData';
import { formatDistrictState } from '../data/indiaLocations';

export default function HomePage() {
  const { donors, requests } = useBloodLink();

  const availableDonors = donors.filter(
    (d) => d.availabilityStatus === 'Available'
  ).length;
  const fulfilledRequests = requests.filter((r) => r.status === 'Fulfilled').length;
  const pendingRequests = requests.filter((r) => r.status !== 'Fulfilled').length;

  return (
    <div>
      <HeroSection
        stats={{
          availableDonors,
          pendingRequests,
        }}
      />

      {/* Key Statistics */}
      <section className="section-sm">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
            <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Platform Network Snapshot</h2>
            <span className="demo-pill">Demonstration Statistics</span>
          </div>
          <div className="stats-grid">
            <DashboardStatCard
              icon={Users}
              value={donors.length}
              label="Registered Donors (Demo)"
            />
            <DashboardStatCard
              icon={Siren}
              value={requests.length}
              label="Blood Requests (Demo)"
            />
            <DashboardStatCard
              icon={HeartHandshake}
              value={fulfilledRequests}
              label="Successful Connections (Demo)"
              accent="var(--success)"
            />
            <DashboardStatCard
              icon={Droplets}
              value={BLOOD_GROUPS.length}
              label="Available Blood Groups"
              accent="var(--info)"
            />
          </div>
        </div>
      </section>

      {/* How BloodLink Works */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Simple 3-Step Workflow</span>
            <h2>How BloodLink Works</h2>
            <p>
              Designed for campus speed, privacy protection, and medical
              responsibility.
            </p>
          </div>
          <div className="steps-grid">
            <div className="card card-hover">
              <div className="step-number">1</div>
              <h3>Volunteer Registration</h3>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                Students and faculty register with their blood group, State &
                District, and explicit consent to be contacted during
                emergencies.
              </p>
            </div>
            <div className="card card-hover">
              <div className="step-number">2</div>
              <h3>Smart Location & Group Search</h3>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                Requesters filter donors by blood group, State, District, and
                real-time availability without exposing private phone numbers
                publicly.
              </p>
            </div>
            <div className="card card-hover">
              <div className="step-number">3</div>
              <h3>Verified Connection & Screening</h3>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                Authorised requesters connect with consented donors. Final
                eligibility is always confirmed by qualified blood bank staff.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Available Blood Groups */}
      <section className="section" style={{ background: '#ffffff', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Blood Group Directory</span>
            <h2>Available Blood Groups</h2>
            <p>Select any blood group to search matching campus donors right away.</p>
          </div>
          <div className="blood-dir-grid">
            {BLOOD_GROUPS.map((bg) => {
              const total = donors.filter((d) => d.bloodGroup === bg).length;
              const avail = donors.filter(
                (d) => d.bloodGroup === bg && d.availabilityStatus === 'Available'
              ).length;
              return (
                <div className="blood-dir-card" key={bg}>
                  <div className="blood-badge" style={{ margin: '0 auto 12px', width: 54, height: 54, fontSize: '1.15rem' }}>
                    {bg}
                  </div>
                  <div style={{ fontWeight: 700, color: 'var(--navy)' }}>
                    {avail} Available
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 14 }}>
                    {total} Registered (Demo)
                  </div>
                  <Link
                    to={`/find-donors?bloodGroup=${encodeURIComponent(bg)}`}
                    className="btn btn-sm btn-outline-red"
                    style={{ width: '100%' }}
                  >
                    Search {bg}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Blood Donation Matters + Recent Requests */}
      <section className="section">
        <div className="container two-col">
          <div className="card">
            <span className="badge badge-danger" style={{ marginBottom: 12 }}>
              Why Blood Donation Matters
            </span>
            <h2 style={{ fontSize: '1.5rem' }}>Every Unit Bridges a Critical Gap</h2>
            <p style={{ color: 'var(--text-muted)' }}>
              In medical emergencies—surgeries, trauma care, thalassemia support,
              and maternal care—timely access to matched blood components can be
              life-saving. College campuses hold a vibrant, civic-minded
              community ready to help when coordinated responsibly.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 18 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <ShieldCheck size={18} color="var(--success)" style={{ marginTop: 3, flexShrink: 0 }} />
                <span>
                  <strong>Safe Intervals:</strong> BloodLink encourages safe
                  donation gaps and never promotes unsafe frequent donations.
                </span>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <Clock size={18} color="var(--primary)" style={{ marginTop: 3, flexShrink: 0 }} />
                <span>
                  <strong>Organized Response:</strong> Structured request IDs
                  replace chaotic forwarded messages.
                </span>
              </div>
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h2 style={{ fontSize: '1.35rem', margin: 0 }}>Recent Blood Requests</h2>
              <Link to="/emergency-request" className="btn btn-sm btn-secondary">
                View All <ArrowRight size={14} />
              </Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {requests.slice(0, 3).map((req) => (
                <div
                  key={req.id}
                  className={`request-card ${req.isUrgent ? 'urgent' : ''}`}
                  style={{ padding: 14 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                    <strong style={{ color: 'var(--navy)' }}>
                      {req.bloodGroup} • {req.unitsRequired} Unit(s)
                    </strong>
                    <span
                      className={`badge ${
                        req.status === 'Fulfilled'
                          ? 'badge-success'
                          : req.status === 'In Progress'
                          ? 'badge-info'
                          : 'badge-danger'
                      }`}
                    >
                      {req.status}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text)', marginTop: 4 }}>
                    {req.hospitalName} ({formatDistrictState(req)})
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 3 }}>
                    ID: {req.id} • Needed by {req.requiredDate}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Awareness Banner */}
      <section className="section-sm">
        <div className="container">
          <div className="emergency-banner">
            <div style={{ maxWidth: 680 }}>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.18)', color: '#ffffff', marginBottom: 10 }}>
                Emergency Blood Donation Awareness
              </span>
              <h2>Need Blood Urgently for a Patient?</h2>
              <p style={{ opacity: 0.92, marginTop: 6 }}>
                Submit an emergency blood request with hospital State & District
                details to generate a tracking ID and notify matching, consented
                campus donors.
              </p>
            </div>
            <Link to="/emergency-request" className="btn btn-secondary">
              <Siren size={18} color="var(--primary)" /> Submit Emergency Request
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Community Voices (Sample Content)</span>
            <h2>Trusted by Students & Faculty</h2>
            <p>Clearly labelled sample testimonials illustrating campus impact.</p>
          </div>
          <div className="steps-grid">
            {SAMPLE_TESTIMONIALS.map((t) => (
              <div className="card" key={t.id}>
                <Quote size={24} color="var(--primary)" style={{ marginBottom: 10 }} />
                <p style={{ fontSize: '0.92rem', color: 'var(--text)', marginBottom: 16 }}>
                  "{t.quote}"
                </p>
                <div style={{ fontWeight: 700, color: 'var(--navy)' }}>{t.name}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
