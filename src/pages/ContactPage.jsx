import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div>
      <div className="page-banner">
        <div className="container">
          <h1>Contact Us</h1>
          <p>
            Reach out to the BloodLink Campus Coordinator Helpdesk for donor
            verification, camp partnerships, or technical support.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 56 }}>
        <div className="two-col">
          <div className="card">
            <h2 style={{ fontSize: '1.3rem', marginBottom: 16 }}>Send a Message</h2>
            {sent && (
              <div className="alert alert-success">
                <CheckCircle2 size={18} />
                <span>Message received! Our campus coordinator team will respond shortly.</span>
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="form-group" style={{ marginBottom: 14 }}>
                <label className="form-label" htmlFor="c-name">Your Name</label>
                <input
                  id="c-name"
                  type="text"
                  className="form-control"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group" style={{ marginBottom: 14 }}>
                <label className="form-label" htmlFor="c-email">Email Address</label>
                <input
                  id="c-email"
                  type="email"
                  className="form-control"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group" style={{ marginBottom: 14 }}>
                <label className="form-label" htmlFor="c-subject">Subject</label>
                <input
                  id="c-subject"
                  type="text"
                  className="form-control"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                />
              </div>
              <div className="form-group" style={{ marginBottom: 18 }}>
                <label className="form-label" htmlFor="c-msg">Message</label>
                <textarea
                  id="c-msg"
                  rows={4}
                  className="form-control"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Send Inquiry
              </button>
            </form>
          </div>

          <div className="card">
            <h2 style={{ fontSize: '1.3rem', marginBottom: 16 }}>Helpdesk Details (Demo)</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <MapPin size={20} color="var(--primary)" style={{ marginTop: 2 }} />
                <div>
                  <strong>Campus Coordinator Office</strong>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    Student Welfare & NSS Block, Kolkata, West Bengal
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <Mail size={20} color="var(--primary)" style={{ marginTop: 2 }} />
                <div>
                  <strong>Email Support</strong>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    helpdesk@bloodlink.edu
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <Phone size={20} color="var(--primary)" style={{ marginTop: 2 }} />
                <div>
                  <strong>Emergency Coordination Desk</strong>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    +91 33 2400 0000 (24×7 Demo Line)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
