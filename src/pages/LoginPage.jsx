import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, LogOut } from 'lucide-react';
import { useBloodLink } from '../context/BloodLinkContext';

export default function LoginPage() {
  const { currentUser, loginDemoUser, logoutDemoUser } = useBloodLink();
  const navigate = useNavigate();

  const [role, setRole] = useState('donor');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    loginDemoUser(role, { name: name.trim(), email: email.trim() });
    if (role === 'admin') navigate('/admin-dashboard');
    else if (role === 'donor') navigate('/donor-dashboard');
    else navigate('/find-donors');
  };

  return (
    <div>
      <div className="page-banner">
        <div className="container">
          <h1>Login / Role Switcher</h1>
          <p>
            Switch between Student, Donor, and Administrator demo roles to
            explore every portal.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 56 }}>
        <div className="auth-wrapper card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h2 style={{ margin: 0, fontSize: '1.3rem' }}>Demo Access Portal</h2>
            <span className="demo-pill">Role-Based Demo</span>
          </div>

          {currentUser?.isAuthenticated && (
            <div className="alert alert-info" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                Signed in as <strong>{currentUser.name}</strong> ({currentUser.role})
              </div>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={logoutDemoUser}
              >
                <LogOut size={14} /> Sign Out
              </button>
            </div>
          )}

          <div className="role-tabs" role="tablist" aria-label="Select demo role">
            {[
              { id: 'donor', label: 'Donor' },
              { id: 'student', label: 'Student' },
              { id: 'admin', label: 'Admin' },
            ].map((r) => (
              <button
                key={r.id}
                type="button"
                className={`role-tab ${role === r.id ? 'active' : ''}`}
                onClick={() => setRole(r.id)}
              >
                {r.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group" style={{ marginBottom: 14 }}>
              <label className="form-label" htmlFor="auth-name">
                Display Name (Optional)
              </label>
              <input
                id="auth-name"
                type="text"
                className="form-control"
                placeholder={`Enter ${role} name or leave blank for default`}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 18 }}>
              <label className="form-label" htmlFor="auth-email">
                Campus Email (Optional)
              </label>
              <input
                id="auth-email"
                type="email"
                className="form-control"
                placeholder="name@college.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <ShieldCheck size={18} /> Continue as {role.charAt(0).toUpperCase() + role.slice(1)}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
