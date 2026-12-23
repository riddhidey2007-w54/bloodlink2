import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Users } from 'lucide-react';
import { BLOOD_GROUPS } from '../data/demoData';
import { useBloodLink } from '../context/BloodLinkContext';

const COMPATIBILITY_NOTES = {
  'O-': 'Universal red cell donor for emergency transfusions',
  'O+': 'Most common positive group; high hospital demand',
  'A+': 'Second most common group; widely needed',
  'A-': 'Vital for A- and AB- patients',
  'B+': 'Frequent requirement across regional hospitals',
  'B-': 'Rare negative group; high emergency value',
  'AB+': 'Universal plasma donor & universal red cell recipient',
  'AB-': 'Rarest blood group; critical campus reserve',
};

export default function BloodDirectoryPage() {
  const { donors } = useBloodLink();

  return (
    <div>
      <div className="page-banner">
        <div className="container">
          <h1>Blood Group Directory</h1>
          <p>
            Explore all eight blood groups, view registered and available donor
            counts, and jump directly to filtered donor search.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 56 }}>
        <div className="blood-dir-grid">
          {BLOOD_GROUPS.map((bg) => {
            const total = donors.filter((d) => d.bloodGroup === bg).length;
            const available = donors.filter(
              (d) => d.bloodGroup === bg && d.availabilityStatus === 'Available'
            ).length;

            return (
              <div className="blood-dir-card" key={bg}>
                <div
                  className="blood-badge"
                  style={{ margin: '0 auto 14px', width: 60, height: 60, fontSize: '1.3rem' }}
                >
                  {bg}
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 8 }}>
                  <span className="badge badge-success">{available} Available</span>
                  <span className="badge badge-neutral">
                    <Users size={12} /> {total} Total
                  </span>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', minHeight: 38, marginBottom: 16 }}>
                  {COMPATIBILITY_NOTES[bg]}
                </p>
                <Link
                  to={`/find-donors?bloodGroup=${encodeURIComponent(bg)}`}
                  className="btn btn-sm btn-primary"
                  style={{ width: '100%' }}
                >
                  <Search size={14} /> Search {bg} Donors
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
