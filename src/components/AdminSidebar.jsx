import React from 'react';
import { BarChart3, Users, Siren, Flag, RefreshCw } from 'lucide-react';

const ITEMS = [
  { id: 'overview', label: 'Analytics Overview', icon: BarChart3 },
  { id: 'donors', label: 'Manage Donors', icon: Users },
  { id: 'requests', label: 'Emergency Requests', icon: Siren },
  { id: 'reports', label: 'Reported Entries', icon: Flag },
];

export default function AdminSidebar({ activeTab, onSelectTab, reportedCount, onResetDemo }) {
  return (
    <aside className="admin-sidebar" aria-label="Admin navigation">
      <div style={{ padding: '6px 10px 12px', borderBottom: '1px solid var(--border)', marginBottom: 8 }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
          Admin Control
        </div>
        <div style={{ fontWeight: 700, color: 'var(--navy)' }}>BloodLink Console</div>
      </div>

      {ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            type="button"
            className={`admin-sidebar-btn ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => onSelectTab(item.id)}
          >
            <Icon size={17} />
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.id === 'reports' && reportedCount > 0 && (
              <span className="badge badge-danger">{reportedCount}</span>
            )}
          </button>
        );
      })}

      <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
        <button
          type="button"
          className="admin-sidebar-btn"
          onClick={onResetDemo}
          style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}
        >
          <RefreshCw size={15} /> Reset Demo Data
        </button>
      </div>
    </aside>
  );
}
