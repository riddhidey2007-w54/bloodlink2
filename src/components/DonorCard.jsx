import React from 'react';
import { MapPin, Building2, Calendar, ShieldCheck, PhoneCall, Flag } from 'lucide-react';
import { formatDistrictState } from '../data/indiaLocations';

export default function DonorCard({ donor, onRequestConnect, onReport }) {
  const isAvailable = donor.availabilityStatus === 'Available';

  return (
    <article className="donor-card">
      <div className="donor-card-top">
        <div>
          <h3 className="donor-name">{donor.fullName}</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
            <span className={`badge ${isAvailable ? 'badge-success' : 'badge-neutral'}`}>
              {isAvailable ? 'Available' : 'Unavailable'}
            </span>
            {donor.verified && (
              <span className="badge badge-info">
                <ShieldCheck size={12} /> Verified
              </span>
            )}
            {donor.isDemo && <span className="demo-pill">Demo</span>}
          </div>
        </div>

        <div className="blood-badge" aria-label={`Blood group ${donor.bloodGroup}`}>
          {donor.bloodGroup}
        </div>
      </div>

      <div className="donor-meta">
        <div className="donor-meta-item">
          <Building2 size={15} color="var(--text-muted)" />
          <span>{donor.department}</span>
        </div>
        <div className="donor-meta-item">
          <MapPin size={15} color="var(--primary)" />
          <span>{formatDistrictState(donor)}</span>
        </div>
        <div className="donor-meta-item">
          <Calendar size={15} color="var(--text-muted)" />
          <span>
            Last Donation:{' '}
            {donor.lastDonationDate ? donor.lastDonationDate : 'No prior record'}
          </span>
        </div>
      </div>

      <div className="donor-card-footer">
        <button
          type="button"
          className="btn btn-sm btn-primary"
          disabled={!isAvailable || !donor.consentGiven}
          onClick={() => onRequestConnect(donor)}
        >
          <PhoneCall size={14} />
          {donor.consentGiven ? 'Request Connection' : 'Consent Pending'}
        </button>

        {onReport && (
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            title="Report entry to admin"
            onClick={() => onReport(donor)}
          >
            <Flag size={13} />
          </button>
        )}
      </div>
    </article>
  );
}
