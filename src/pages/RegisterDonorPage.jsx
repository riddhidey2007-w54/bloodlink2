import React from 'react';
import { ShieldCheck, Lock, Stethoscope } from 'lucide-react';
import RegistrationForm from '../components/RegistrationForm';

export default function RegisterDonorPage() {
  return (
    <div>
      <div className="page-banner">
        <div className="container">
          <h1>Become a Blood Donor</h1>
          <p>
            Join the BloodLink college donor network across any Indian State and
            District. Your private details stay protected.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 56 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(260px, 1fr)', gap: 24, alignItems: 'start' }} className="reg-layout">
          <RegistrationForm />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card">
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
                <Lock size={18} color="var(--primary)" />
                <h3 style={{ margin: 0, fontSize: '1rem' }}>Privacy Protection</h3>
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', margin: 0 }}>
                Your College ID, email address, and mobile number are never
                shown publicly on donor cards.
              </p>
            </div>

            <div className="card">
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
                <Stethoscope size={18} color="var(--info)" />
                <h3 style={{ margin: 0, fontSize: '1rem' }}>Medical Screening</h3>
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', margin: 0 }}>
                Registration records your willingness to volunteer. Actual
                medical eligibility is always verified by qualified doctors or
                blood bank staff prior to donation.
              </p>
            </div>

            <div className="card">
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
                <ShieldCheck size={18} color="var(--success)" />
                <h3 style={{ margin: 0, fontSize: '1rem' }}>Full Control</h3>
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', margin: 0 }}>
                You can toggle your availability or deactivate your profile
                anytime from your Donor Dashboard.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
