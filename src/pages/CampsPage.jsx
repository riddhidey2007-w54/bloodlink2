import React, { useState } from 'react';
import { Calendar, Clock, MapPin, CheckCircle2, Building } from 'lucide-react';
import { useBloodLink } from '../context/BloodLinkContext';
import { formatDistrictState } from '../data/indiaLocations';

export default function CampsPage() {
  const { camps, currentUser, registerForCamp } = useBloodLink();
  const [registeredIds, setRegisteredIds] = useState([]);

  const handleRegister = (campId) => {
    if (registeredIds.includes(campId)) return;
    registerForCamp(campId, currentUser?.name);
    setRegisteredIds((prev) => [...prev, campId]);
  };

  return (
    <div>
      <div className="page-banner">
        <div className="container">
          <h1>College Blood Donation Camps</h1>
          <p>
            Upcoming campus drives organized in partnership with licensed
            government and hospital blood banks.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 56 }}>
        <div className="donors-grid">
          {camps.map((camp) => {
            const isRegistered = registeredIds.includes(camp.id);
            return (
              <div className="card card-hover" key={camp.id} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge badge-info">{camp.organizer}</span>
                  <span className="demo-pill">Demo Camp</span>
                </div>
                <h3 style={{ margin: 0 }}>{camp.title}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: '0.88rem', color: 'var(--text)' }}>
                  <div>
                    <Calendar size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                    {camp.date}
                  </div>
                  <div>
                    <Clock size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                    {camp.time}
                  </div>
                  <div>
                    <MapPin size={14} color="var(--primary)" style={{ verticalAlign: 'middle', marginRight: 6 }} />
                    {camp.venue} ({formatDistrictState(camp)})
                  </div>
                  <div>
                    <Building size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                    Partner: {camp.partnerHospital}
                  </div>
                </div>

                <div style={{ marginTop: 'auto', paddingTop: 12, borderTop: '1px solid #f1f5f9' }}>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 10 }}>
                    Registrations: <strong>{camp.registeredCount}</strong> / {camp.capacity}
                  </div>
                  <button
                    type="button"
                    className={`btn btn-sm ${isRegistered ? 'btn-secondary' : 'btn-primary'}`}
                    style={{ width: '100%' }}
                    disabled={isRegistered}
                    onClick={() => handleRegister(camp.id)}
                  >
                    {isRegistered ? (
                      <>
                        <CheckCircle2 size={14} /> Registered
                      </>
                    ) : (
                      'Register for Camp'
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
