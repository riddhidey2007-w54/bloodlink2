import React, { useState, useMemo } from 'react';
import {
  Users,
  Siren,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useBloodLink } from '../context/BloodLinkContext';
import AdminSidebar from '../components/AdminSidebar';
import { DashboardStatCard } from '../components/DashboardCards';
import { BloodGroupChart, MonthlyActivityChart } from '../components/Charts';
import StateDistrictFields from '../components/StateDistrictFields';
import { formatDistrictState } from '../data/indiaLocations';

export default function AdminDashboardPage() {
  const {
    donors,
    requests,
    verifyDonor,
    removeDonor,
    resolveReport,
    updateRequestStatus,
    resetDemoData,
  } = useBloodLink();

  const [activeTab, setActiveTab] = useState('overview');
  const [adminStateFilter, setAdminStateFilter] = useState('');
  const [adminDistrictFilter, setAdminDistrictFilter] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const pendingRequests = requests.filter((r) => r.status === 'Pending').length;
  const fulfilledRequests = requests.filter((r) => r.status === 'Fulfilled').length;
  const reportedDonors = donors.filter((d) => d.reported);

  const filteredAdminDonors = useMemo(() => {
    return donors.filter((d) => {
      if (adminStateFilter && d.state !== adminStateFilter) return false;
      if (adminDistrictFilter && d.district !== adminDistrictFilter) return false;
      return true;
    });
  }, [donors, adminStateFilter, adminDistrictFilter]);

  return (
    <div>
      <div className="page-banner">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h1>Admin Dashboard</h1>
              <p>
                Monitor blood group inventory, verify campus donor profiles,
                review emergency requests, and moderate reported entries.
              </p>
            </div>
            <span className="demo-pill">Admin Demo Console</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 56 }}>
        <div className="admin-layout">
          <AdminSidebar
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            reportedCount={reportedDonors.length}
            onResetDemo={resetDemoData}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Top Summary Cards */}
            <div className="stats-grid">
              <DashboardStatCard icon={Users} value={donors.length} label="Total Registered Donors" />
              <DashboardStatCard icon={Siren} value={requests.length} label="Total Blood Requests" />
              <DashboardStatCard icon={Clock} value={pendingRequests} label="Pending Requests" accent="var(--warning)" />
              <DashboardStatCard icon={CheckCircle2} value={fulfilledRequests} label="Fulfilled Requests" accent="var(--success)" />
            </div>

            {activeTab === 'overview' && (
              <div className="two-col">
                <BloodGroupChart donors={donors} />
                <MonthlyActivityChart />
              </div>
            )}

            {activeTab === 'donors' && (
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
                  <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
                    Manage Donor Registrations ({filteredAdminDonors.length})
                  </h2>
                  {(adminStateFilter || adminDistrictFilter) && (
                    <button
                      type="button"
                      className="btn btn-sm btn-secondary"
                      onClick={() => {
                        setAdminStateFilter('');
                        setAdminDistrictFilter('');
                      }}
                    >
                      Clear Location Filter
                    </button>
                  )}
                </div>

                <div className="form-grid" style={{ marginBottom: 18 }}>
                  <StateDistrictFields
                    idPrefix="admin-loc"
                    stateLabel="Filter by State"
                    districtLabel="Filter by District"
                    stateValue={adminStateFilter}
                    districtValue={adminDistrictFilter}
                    onStateChange={setAdminStateFilter}
                    onDistrictChange={setAdminDistrictFilter}
                    includeAllOption={true}
                    allStateLabel="All States / UTs"
                    allDistrictLabel="All Districts"
                  />
                </div>

                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Blood</th>
                        <th>Location (District, State)</th>
                        <th>Status</th>
                        <th>Verified</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredAdminDonors.map((d) => (
                        <tr key={d.id}>
                          <td>
                            <strong>{d.fullName}</strong>
                            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                              {d.collegeId}
                            </div>
                          </td>
                          <td>
                            <span className="badge badge-danger">{d.bloodGroup}</span>
                          </td>
                          <td>{formatDistrictState(d)}</td>
                          <td>
                            <span className={`badge ${d.availabilityStatus === 'Available' ? 'badge-success' : 'badge-neutral'}`}>
                              {d.availabilityStatus}
                            </span>
                          </td>
                          <td>
                            <span className={`badge ${d.verified ? 'badge-info' : 'badge-warning'}`}>
                              {d.verified ? 'Verified' : 'Pending'}
                            </span>
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: 6 }}>
                              <button
                                type="button"
                                className="btn btn-sm btn-secondary"
                                onClick={() => verifyDonor(d.id)}
                                title="Toggle Verification"
                              >
                                <ShieldCheck size={14} />
                              </button>
                              <button
                                type="button"
                                className="btn btn-sm btn-outline-red"
                                onClick={() => setConfirmDeleteId(d.id)}
                                title="Remove Donor"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'requests' && (
              <div className="card">
                <h2 style={{ margin: '0 0 16px', fontSize: '1.25rem' }}>
                  Review Emergency Requests
                </h2>
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Patient & Group</th>
                        <th>Hospital & Location</th>
                        <th>Status</th>
                        <th>Update</th>
                      </tr>
                    </thead>
                    <tbody>
                      {requests.map((r) => (
                        <tr key={r.id}>
                          <td>
                            <strong>{r.id}</strong>
                            {r.isUrgent && (
                              <div>
                                <span className="badge badge-danger">Urgent</span>
                              </div>
                            )}
                          </td>
                          <td>
                            {r.patientName} ({r.bloodGroup}, {r.unitsRequired}u)
                          </td>
                          <td>
                            {r.hospitalName}
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                              {formatDistrictState(r)}
                            </div>
                          </td>
                          <td>
                            <span
                              className={`badge ${
                                r.status === 'Fulfilled'
                                  ? 'badge-success'
                                  : r.status === 'In Progress'
                                  ? 'badge-info'
                                  : 'badge-warning'
                              }`}
                            >
                              {r.status}
                            </span>
                          </td>
                          <td>
                            <select
                              className="form-control"
                              style={{ padding: '6px 10px', minWidth: 130 }}
                              value={r.status}
                              onChange={(e) => updateRequestStatus(r.id, e.target.value)}
                            >
                              <option value="Pending">Pending</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Fulfilled">Fulfilled</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'reports' && (
              <div className="card">
                <h2 style={{ margin: '0 0 16px', fontSize: '1.25rem' }}>
                  Reported Users & Entries ({reportedDonors.length})
                </h2>
                {reportedDonors.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)' }}>
                    No reported donor entries pending moderation.
                  </p>
                ) : (
                  <div style={{ display: 'grid', gap: 12 }}>
                    {reportedDonors.map((d) => (
                      <div key={d.id} className="request-card urgent" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                        <div>
                          <strong>{d.fullName}</strong> ({d.bloodGroup}) — {formatDistrictState(d)}
                          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                            ID: {d.collegeId}
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button
                            type="button"
                            className="btn btn-sm btn-secondary"
                            onClick={() => resolveReport(d.id)}
                          >
                            Dismiss Report
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-primary"
                            onClick={() => removeDonor(d.id)}
                          >
                            Remove Entry
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {confirmDeleteId && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <h3 style={{ marginTop: 0 }}>Confirm Entry Removal</h3>
            <p style={{ color: 'var(--text-muted)' }}>
              Are you sure you want to remove donor record <strong>{confirmDeleteId}</strong>?
              This action cannot be undone.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setConfirmDeleteId(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  removeDonor(confirmDeleteId);
                  setConfirmDeleteId(null);
                }}
              >
                Remove Donor
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
