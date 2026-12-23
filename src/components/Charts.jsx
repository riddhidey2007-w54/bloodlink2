import React from 'react';
import { BLOOD_GROUPS, MONTHLY_DONATION_ACTIVITY } from '../data/demoData';

export function BloodGroupChart({ donors }) {
  const counts = BLOOD_GROUPS.map((bg) => ({
    bloodGroup: bg,
    count: donors.filter((d) => d.bloodGroup === bg).length,
  }));
  const max = Math.max(1, ...counts.map((c) => c.count));

  return (
    <div className="card">
      <h3 style={{ fontSize: '1.05rem', marginBottom: 16 }}>
        Blood-Group-Wise Registered Donors
      </h3>
      <div className="chart-bars">
        {counts.map((item) => (
          <div className="chart-row" key={item.bloodGroup}>
            <strong style={{ color: 'var(--primary)' }}>{item.bloodGroup}</strong>
            <div className="chart-track">
              <div
                className="chart-fill"
                style={{ width: `${(item.count / max) * 100}%` }}
              />
            </div>
            <span style={{ textAlign: 'right', fontWeight: 700 }}>{item.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MonthlyActivityChart() {
  const maxVal = Math.max(
    1,
    ...MONTHLY_DONATION_ACTIVITY.flatMap((m) => [m.donations, m.requests])
  );

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h3 style={{ fontSize: '1.05rem', margin: 0 }}>
          Monthly Donation Activity (Demo)
        </h3>
        <div style={{ display: 'flex', gap: 12, fontSize: '0.78rem' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--primary)' }} />
            Donations
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: '#94a3b8' }} />
            Requests
          </span>
        </div>
      </div>

      <div className="monthly-chart">
        {MONTHLY_DONATION_ACTIVITY.map((m) => (
          <div className="monthly-col" key={m.month}>
            <div className="monthly-bar-group">
              <div
                className="monthly-bar donations"
                style={{ height: `${(m.donations / maxVal) * 100}%` }}
                title={`${m.donations} donations`}
              />
              <div
                className="monthly-bar requests"
                style={{ height: `${(m.requests / maxVal) * 100}%` }}
                title={`${m.requests} requests`}
              />
            </div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              {m.month}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
