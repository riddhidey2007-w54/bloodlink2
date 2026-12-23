import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Calendar,
  Edit3,
  PowerOff,
  CheckCircle2,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { useBloodLink } from '../context/BloodLinkContext';
import { formatLocation } from '../data/indiaLocations';
import StateDistrictFields from '../components/StateDistrictFields';
import { DEPARTMENTS, YEARS_SEMESTERS } from '../data/demoData';

export default function DonorDashboardPage() {
  const {
    donors,
    requests,
    connections,
    currentUser,
    toggleDonorAvailability,
    updateDonorProfile,
    updateConnectionStatus,
  } = useBloodLink();

  const donorProfile =
    donors.find((d) => d.id === currentUser?.donorId) || donors[0];

  const [editing, setEditing] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [editErrors, setEditErrors] = useState({});
  const [editForm, setEditForm] = useState({
    fullName: '',
    department: '',
    yearSemester: '',
    state: '',
    district: '',
    area: '',
    lastDonationDate: '',
  });

  useEffect(() => {
    if (donorProfile) {
      setEditForm({
        fullName: donorProfile.fullName || '',
        department: donorProfile.department || '',
        yearSemester: donorProfile.yearSemester || '',
        state: donorProfile.state || '',
        district: donorProfile.district || '',
        area: donorProfile.area || '',
        lastDonationDate: donorProfile.lastDonationDate || '',
      });
    }
  }, [donorProfile]);

  if (!donorProfile) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h3>No Donor Profile Active</h3>
          <p>Register as a donor to access your personal donor dashboard.</p>
          <Link to="/register" className="btn btn-primary">
            Register as Donor
          </Link>
        </div>
      </div>
    );
  }

  const isAvailable = donorProfile.availabilityStatus === 'Available';
  const myConnections = connections.filter((c) => c.donorId === donorProfile.id);
  const matchingRequests = requests.filter(
    (r) => r.bloodGroup === donorProfile.bloodGroup
  );

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const errs = {};
    if (!editForm.fullName.trim()) errs.fullName = 'Full name is required.';
    if (!editForm.state) errs.state = 'Please select your state';
    if (!editForm.district) errs.district = 'Please select your district';
    if (!editForm.area.trim()) errs.area = 'Area / location is required.';

    if (Object.keys(errs).length > 0) {
      setEditErrors(errs);
      return;
    }

    updateDonorProfile(donorProfile.id, editForm);
    setEditErrors({});
    setEditing(false);
    setSavedMsg('Profile and location updated successfully.');
    setTimeout(() => setSavedMsg(''), 3500);
  };

  return (
    <div>
      <div className="page-banner">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
            <div>
              <h1>Donor Dashboard</h1>
              <p>
                Manage your availability, State/District location, connection
                requests, and verified donation history.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setEditing((v) => !v)}
              >
                <Edit3 size={16} /> {editing ? 'Cancel Edit' : 'Edit Profile'}
              </button>
              <button
                type="button"
                className={`btn ${isAvailable ? 'btn-outline-red' : 'btn-primary'}`}
                onClick={() => toggleDonorAvailability(donorProfile.id)}
              >
                <PowerOff size={16} />
                {isAvailable ? 'Deactivate Availability' : 'Activate Availability'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 56 }}>
        {savedMsg && (
          <div className="alert alert-success">
            <CheckCircle2 size={18} />
            <span>{savedMsg}</span>
          </div>
        )}

        {/* Profile Summary */}
        <div className="two-col" style={{ marginBottom: 24 }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div>
                <h2 style={{ margin: '0 0 6px', fontSize: '1.35rem' }}>
                  {donorProfile.fullName}
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                  <span className={`badge ${isAvailable ? 'badge-success' : 'badge-neutral'}`}>
                    {donorProfile.availabilityStatus}
                  </span>
                  <span className={`badge ${donorProfile.verified ? 'badge-info' : 'badge-warning'}`}>
                    <ShieldCheck size={12} />{' '}
                    {donorProfile.verified ? 'Verified Profile' : 'Verification Pending'}
                  </span>
                </div>
              </div>
              <div className="blood-badge" style={{ width: 54, height: 54, fontSize: '1.2rem' }}>
                {donorProfile.bloodGroup}
              </div>
            </div>

            <div style={{ display: 'grid', gap: 8, fontSize: '0.9rem' }}>
              <div>
                <strong>College ID:</strong> {donorProfile.collegeId}
              </div>
              <div>
                <strong>Department:</strong> {donorProfile.department} ({donorProfile.yearSemester})
              </div>
              <div>
                <MapPin size={14} color="var(--primary)" style={{ verticalAlign: 'middle' }} />{' '}
                <strong>Location:</strong> {formatLocation(donorProfile)}
              </div>
              <div>
                <Calendar size={14} color="var(--text-muted)" style={{ verticalAlign: 'middle' }} />{' '}
                <strong>Last Donation:</strong>{' '}
                {donorProfile.lastDonationDate || 'No prior donation recorded'}
              </div>
            </div>
          </div>

          {/* Donor Recognition */}
          <div className="card">
            <h3 style={{ margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Award size={20} color="var(--primary)" /> Donor Recognition & History
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: 0 }}>
              Verified donation milestones are celebrated responsibly while
              respecting safe medical recovery intervals.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
              <div className="card" style={{ padding: 14, flex: 1, minWidth: 130, background: '#f8fafc' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--navy)' }}>
                  {donorProfile.donationsCount || 0}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Verified Donations
                </div>
              </div>
              <div className="card" style={{ padding: 14, flex: 1, minWidth: 130, background: '#fef2f2' }}>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--primary)' }}>
                  {(donorProfile.donationsCount || 0) >= 3
                    ? 'Campus LifeSaver'
                    : (donorProfile.donationsCount || 0) >= 1
                    ? 'First-Drop Hero'
                    : 'Ready Volunteer'}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Milestone Badge
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Edit Profile Form */}
        {editing && (
          <div className="card" style={{ marginBottom: 24 }}>
            <h3 style={{ marginBottom: 16 }}>Edit Donor Profile & Location</h3>
            <form onSubmit={handleSaveProfile} noValidate>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="edit-name">
                    Full Name <span className="req">*</span>
                  </label>
                  <input
                    id="edit-name"
                    type="text"
                    className={`form-control ${editErrors.fullName ? 'error' : ''}`}
                    value={editForm.fullName}
                    onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
                  />
                  {editErrors.fullName && <span className="field-error">{editErrors.fullName}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="edit-dept">
                    Department
                  </label>
                  <select
                    id="edit-dept"
                    className="form-control"
                    value={editForm.department}
                    onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="edit-year">
                    Year / Semester
                  </label>
                  <select
                    id="edit-year"
                    className="form-control"
                    value={editForm.yearSemester}
                    onChange={(e) => setEditForm({ ...editForm, yearSemester: e.target.value })}
                  >
                    {YEARS_SEMESTERS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="edit-last-date">
                    Last Donation Date
                  </label>
                  <input
                    id="edit-last-date"
                    type="date"
                    className="form-control"
                    value={editForm.lastDonationDate}
                    onChange={(e) => setEditForm({ ...editForm, lastDonationDate: e.target.value })}
                  />
                </div>

                <StateDistrictFields
                  idPrefix="edit-profile"
                  required={true}
                  stateValue={editForm.state}
                  districtValue={editForm.district}
                  onStateChange={(val) => {
                    setEditForm((prev) => ({ ...prev, state: val, district: '' }));
                    setEditErrors((prev) => ({ ...prev, state: '' }));
                  }}
                  onDistrictChange={(val) => {
                    setEditForm((prev) => ({ ...prev, district: val }));
                    setEditErrors((prev) => ({ ...prev, district: '' }));
                  }}
                  stateError={editErrors.state}
                  districtError={editErrors.district}
                />

                <div className="form-group full-width">
                  <label className="form-label" htmlFor="edit-area">
                    Area / Location <span className="req">*</span>
                  </label>
                  <input
                    id="edit-area"
                    type="text"
                    className={`form-control ${editErrors.area ? 'error' : ''}`}
                    value={editForm.area}
                    onChange={(e) => setEditForm({ ...editForm, area: e.target.value })}
                  />
                  {editErrors.area && <span className="field-error">{editErrors.area}</span>}
                </div>
              </div>

              <div style={{ marginTop: 18, display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-primary">
                  Save Changes
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Connection Requests & Matching Emergency Requests */}
        <div className="two-col">
          <div className="card">
            <h3 style={{ marginBottom: 14 }}>Connection Requests Received</h3>
            {myConnections.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                No connection requests yet.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {myConnections.map((conn) => (
                  <div key={conn.id} className="request-card" style={{ padding: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <strong>{conn.requesterName}</strong>
                      <span className={`badge ${conn.status === 'Accepted' ? 'badge-success' : 'badge-warning'}`}>
                        {conn.status}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text)' }}>
                      Hospital: {conn.hospital}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: '4px 0 10px' }}>
                      {conn.message}
                    </div>
                    {conn.status === 'Pending' && (
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          type="button"
                          className="btn btn-sm btn-primary"
                          onClick={() => updateConnectionStatus(conn.id, 'Accepted')}
                        >
                          Accept
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-secondary"
                          onClick={() => updateConnectionStatus(conn.id, 'Declined')}
                        >
                          Decline
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card">
            <h3 style={{ marginBottom: 14 }}>
              Matching {donorProfile.bloodGroup} Requests
            </h3>
            {matchingRequests.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                No active requests matching {donorProfile.bloodGroup}.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {matchingRequests.map((req) => (
                  <div key={req.id} className={`request-card ${req.isUrgent ? 'urgent' : ''}`} style={{ padding: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong>{req.hospitalName}</strong>
                      <span className="badge badge-danger">{req.status}</span>
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 4 }}>
                      {formatLocation(req)} • {req.unitsRequired} Unit(s) • By {req.requiredDate}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
