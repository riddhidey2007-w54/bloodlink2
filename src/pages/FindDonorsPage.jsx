import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SearchX, ShieldCheck, CheckCircle2, Phone, Mail } from 'lucide-react';
import { useBloodLink } from '../context/BloodLinkContext';
import SearchFilters from '../components/SearchFilters';
import DonorCard from '../components/DonorCard';
import { formatLocation } from '../data/indiaLocations';

const DEFAULT_FILTERS = {
  query: '',
  bloodGroup: '',
  state: '',
  district: '',
  availability: '',
  sortBy: 'relevance',
};

export default function FindDonorsPage() {
  const [searchParams] = useSearchParams();
  const { donors, currentUser, requestDonorConnection, reportDonor } = useBloodLink();

  const [filters, setFilters] = useState({
    ...DEFAULT_FILTERS,
    bloodGroup: searchParams.get('bloodGroup') || '',
  });

  useEffect(() => {
    const bg = searchParams.get('bloodGroup');
    if (bg) {
      setFilters((prev) => ({ ...prev, bloodGroup: bg }));
    }
  }, [searchParams]);

  const [selectedDonor, setSelectedDonor] = useState(null);
  const [hospitalInput, setHospitalInput] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [connectionDone, setConnectionDone] = useState(false);
  const [reportNotice, setReportNotice] = useState('');

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
      ...(field === 'state' ? { district: '' } : {}),
    }));
  };

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const filteredDonors = useMemo(() => {
    const q = filters.query.trim().toLowerCase();

    const list = donors.filter((d) => {
      if (filters.bloodGroup && d.bloodGroup !== filters.bloodGroup) return false;
      if (filters.state && d.state !== filters.state) return false;
      if (filters.district && d.district !== filters.district) return false;
      if (filters.availability && d.availabilityStatus !== filters.availability) {
        return false;
      }
      if (q) {
        const hay = `${d.fullName} ${d.area || ''} ${d.district || ''} ${d.state || ''} ${d.department || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filters.sortBy === 'name') {
      return [...list].sort((a, b) => a.fullName.localeCompare(b.fullName));
    }
    if (filters.sortBy === 'donations') {
      return [...list].sort((a, b) => (b.donationsCount || 0) - (a.donationsCount || 0));
    }
    return [...list].sort((a, b) => {
      if (a.availabilityStatus === b.availabilityStatus) {
        return (b.verified ? 1 : 0) - (a.verified ? 1 : 0);
      }
      return a.availabilityStatus === 'Available' ? -1 : 1;
    });
  }, [donors, filters]);

  const openConnectModal = (donor) => {
    setSelectedDonor(donor);
    setHospitalInput('');
    setMessageInput('');
    setConnectionDone(false);
  };

  const handleConfirmConnection = (e) => {
    e.preventDefault();
    if (!selectedDonor) return;
    requestDonorConnection(selectedDonor.id, {
      requesterName: currentUser.name,
      hospital: hospitalInput || 'Campus Medical Referral',
      message: messageInput || 'Urgent blood requirement connection request.',
    });
    setConnectionDone(true);
  };

  const handleReport = (donor) => {
    reportDonor(donor.id);
    setReportNotice(`Entry for ${donor.fullName} has been flagged for admin review.`);
    setTimeout(() => setReportNotice(''), 4000);
  };

  return (
    <div>
      <div className="page-banner">
        <div className="container">
          <h1>Find Blood Donors</h1>
          <p>
            Search verified campus volunteers by blood group, Indian State &
            District, and availability. Private contact details are protected and
            only shared with authorised users after donor consent.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 48 }}>
        {reportNotice && (
          <div className="alert alert-warning" role="status">
            <span>{reportNotice}</span>
          </div>
        )}

        <SearchFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleReset}
          resultCount={filteredDonors.length}
        />

        {filteredDonors.length === 0 ? (
          <div className="empty-state">
            <SearchX size={42} color="var(--text-muted)" />
            <h3>No Matching Donors Found</h3>
            <p>
              Try clearing some filters or expanding your search to another
              district or state.
            </p>
            <button type="button" className="btn btn-primary" onClick={handleReset}>
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="donors-grid">
            {filteredDonors.map((donor) => (
              <DonorCard
                key={donor.id}
                donor={donor}
                onRequestConnect={openConnectModal}
                onReport={handleReport}
              />
            ))}
          </div>
        )}
      </div>

      {/* Authorised Connection Modal */}
      {selectedDonor && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Request Donor Connection">
          <div className="modal-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
                Connect with {selectedDonor.fullName}
              </h2>
              <span className="blood-badge">{selectedDonor.bloodGroup}</span>
            </div>

            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: 0 }}>
              Location: <strong>{formatLocation(selectedDonor)}</strong>
            </p>

            {!currentUser?.isAuthenticated || !currentUser?.verifiedRequester ? (
              <div className="alert alert-warning">
                <div>
                  <strong>Authorisation Required:</strong> Please{' '}
                  <Link to="/login" style={{ textDecoration: 'underline', fontWeight: 700 }}>
                    sign in as an authorised campus user
                  </Link>{' '}
                  to view consented donor contact details.
                </div>
              </div>
            ) : connectionDone ? (
              <div>
                <div className="alert alert-success">
                  <CheckCircle2 size={18} style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Connection Request Sent!</strong> Because you are an
                    authorised requester and this donor provided consent,
                    verified contact details are shown below:
                  </div>
                </div>
                <div className="card" style={{ background: '#f8fafc', padding: 16, marginBottom: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <Phone size={15} color="var(--primary)" />
                    <strong>Mobile:</strong> {selectedDonor.mobile}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Mail size={15} color="var(--primary)" />
                    <strong>Email:</strong> {selectedDonor.email}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => setSelectedDonor(null)}
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmConnection}>
                <div className="alert alert-info" style={{ fontSize: '0.84rem' }}>
                  <ShieldCheck size={18} style={{ flexShrink: 0 }} />
                  <span>
                    Donor has consented to share contact details with
                    authorised requesters. Confirm hospital details to proceed.
                  </span>
                </div>
                <div className="form-group" style={{ marginBottom: 14 }}>
                  <label className="form-label" htmlFor="conn-hosp">
                    Hospital / Medical Facility
                  </label>
                  <input
                    id="conn-hosp"
                    type="text"
                    className="form-control"
                    placeholder="e.g. SSKM Medical College"
                    value={hospitalInput}
                    onChange={(e) => setHospitalInput(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 18 }}>
                  <label className="form-label" htmlFor="conn-msg">
                    Note for Donor
                  </label>
                  <textarea
                    id="conn-msg"
                    rows={2}
                    className="form-control"
                    placeholder="Brief details on urgency and timing..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                  />
                </div>
                <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setSelectedDonor(null)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Confirm & View Contact
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
