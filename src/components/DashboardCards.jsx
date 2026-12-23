import React from 'react';

export function DashboardStatCard({ icon: Icon, value, label, accent = 'var(--primary)' }) {
  return (
    <div className="stat-card">
      <div
        className="stat-icon"
        style={{
          background: accent === 'var(--primary)' ? 'var(--primary-light)' : '#f1f5f9',
          color: accent,
        }}
      >
        <Icon size={22} />
      </div>
      <div>
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}
