import React from 'react';
import { Siren, MapPin, Clock } from 'lucide-react';
import EmergencyRequestForm from '../components/EmergencyRequestForm';
import { useBloodLink } from '../context/BloodLinkContext';
import { formatLocation } from '../data/indiaLocations';

export default function EmergencyRequestPage() {
  const { requests, updateRequestStatus } = useBloodLink();

  return (
    <div>
      <div className="page-banner">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <Siren size={26} color="var(--primary)" />
            <h1 style={{ margin: 0 }}>Emergency Blood Request</h1>
          </div>
          <p>
            Submit an urgent blood request with Hospital State & District to
            generate a tracking ID and alert matching consented donors.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 56 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 32 }}>
          <EmergencyRequestForm />

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
              <h2 style={{ margin: 0 }}>Emergency Request Tracker</h2>
              <span className="demo-pill">Live Status Dashboard</span>
            </div>

            <div style={{ display: 'grid', gap: 14 }}>
              {requests.map((req) => (
                <div
                  key={req.id}
                  className={`request-card ${req.isUrgent ? 'urgent' : ''}`}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                        <span className="blood-badge" style={{ height: 34, minWidth: 38, fontSize: '0.9rem' }}>
                          {req.bloodGroup}
                        </span>
                        <strong style={{ fontSize: '1.05rem', color: 'var(--navy)' }}>
                          {req.patientName} — {req.unitsRequired} Unit(s)
                        </strong>
                        {req.isUrgent && (
                          <span className="badge badge-danger">
                            <Siren size={12} /> URGENT
                          </span>
                        )}
                        <span
                          className={`badge ${
                            req.status === 'Fulfilled'
                              ? 'badge-success'
                              : req.status === 'In Progress'
                              ? 'badge-info'
                              : 'badge-warning'
                          }`}
                        >
                          {req.status}
                        </span>
                        {req.isDemo && <span className="demo-pill">Demo</span>}
                      </div>

                      <div style={{ fontSize: '0.9rem', color: 'var(--text)', marginBottom: 4 }}>
                        <strong>{req.hospitalName}</strong> •{' '}
                        <MapPin size={14} style={{ verticalAlign: 'middle' }} />{' '}
                        {formatLocation(req)}
                      </div>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', margin: '6px 0' }}>
                        {req.description}
                      </p>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                        <span>Tracking ID: <strong>{req.id}</strong></span>
                        <span>
                          <Clock size={12} style={{ verticalAlign: 'middle' }} /> Needed by: {req.requiredDate}
                        </span>
                        <span>Contact: {req.contactPerson}</span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {req.status === 'Pending' && (
                        <button
                          type="button"
                          className="btn btn-sm btn-secondary"
                          onClick={() => updateRequestStatus(req.id, 'In Progress')}
                        >
                          Mark In Progress
                        </button>
                      )}
                      {req.status !== 'Fulfilled' && (
                        <button
                          type="button"
                          className="btn btn-sm btn-primary"
                          onClick={() => updateRequestStatus(req.id, 'Fulfilled')}
                        >
                          Confirm Fulfilled
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
