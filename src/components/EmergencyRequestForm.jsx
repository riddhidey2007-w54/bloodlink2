import React, { useState } from 'react';
import { Siren, CheckCircle2 } from 'lucide-react';
import { BLOOD_GROUPS } from '../data/demoData';
import { useBloodLink } from '../context/BloodLinkContext';
import StateDistrictFields from './StateDistrictFields';

const INITIAL_REQ = {
  patientName: '',
  bloodGroup: '',
  hospitalName: '',
  state: '',
  district: '',
  area: '',
  unitsRequired: 1,
  requiredDate: '',
  contactPerson: '',
  contactNumber: '',
  description: '',
  isUrgent: true,
};

export default function EmergencyRequestForm({ onSubmitted }) {
  const { submitEmergencyRequest } = useBloodLink();
  const [form, setForm] = useState(INITIAL_REQ);
  const [errors, setErrors] = useState({});
  const [submittedInfo, setSubmittedInfo] = useState(null);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.patientName.trim()) next.patientName = 'Patient name is required.';
    if (!form.bloodGroup) next.bloodGroup = 'Required blood group must be selected.';
    if (!form.hospitalName.trim()) next.hospitalName = 'Hospital name is required.';
    if (!form.state) next.state = 'Please select your state';
    if (!form.district) next.district = 'Please select your district';
    if (!form.area.trim()) next.area = 'Hospital area / locality is required.';
    if (!form.requiredDate) next.requiredDate = 'Required date is required.';
    if (!form.contactPerson.trim()) next.contactPerson = 'Contact person name is required.';
    const cleanPhone = form.contactNumber.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      next.contactNumber = 'Enter a valid 10-digit contact number.';
    }
    if (!form.description.trim()) {
      next.description = 'Please provide a brief emergency description.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const result = submitEmergencyRequest({
      ...form,
      contactNumber: form.contactNumber.replace(/\D/g, ''),
    });

    setSubmittedInfo(result);
    setForm(INITIAL_REQ);
    if (onSubmitted) onSubmitted(result);
  };

  return (
    <div className="card">
      {submittedInfo && (
        <div className="alert alert-success" role="status">
          <CheckCircle2 size={20} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>Emergency Request Submitted!</strong> Tracking ID:{' '}
            <code>{submittedInfo.request.id}</code> (Status: <strong>Pending</strong>).
            Alert sent to <strong>{submittedInfo.matchingDonorsCount}</strong>{' '}
            available, consented donor(s) in {submittedInfo.request.state}. Note:
            Blood is not marked arranged until a verified connection takes place.
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="req-patient">
              Patient Name <span className="req">*</span>
            </label>
            <input
              id="req-patient"
              type="text"
              className={`form-control ${errors.patientName ? 'error' : ''}`}
              placeholder="Patient full name"
              value={form.patientName}
              onChange={(e) => updateField('patientName', e.target.value)}
            />
            {errors.patientName && <span className="field-error">{errors.patientName}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="req-bg">
              Required Blood Group <span className="req">*</span>
            </label>
            <select
              id="req-bg"
              className={`form-control ${errors.bloodGroup ? 'error' : ''}`}
              value={form.bloodGroup}
              onChange={(e) => updateField('bloodGroup', e.target.value)}
            >
              <option value="">Select Blood Group</option>
              {BLOOD_GROUPS.map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
            {errors.bloodGroup && <span className="field-error">{errors.bloodGroup}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="req-hospital">
              Hospital Name <span className="req">*</span>
            </label>
            <input
              id="req-hospital"
              type="text"
              className={`form-control ${errors.hospitalName ? 'error' : ''}`}
              placeholder="e.g. SSKM Medical College & Hospital"
              value={form.hospitalName}
              onChange={(e) => updateField('hospitalName', e.target.value)}
            />
            {errors.hospitalName && <span className="field-error">{errors.hospitalName}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="req-units">
              Number of Units Required <span className="req">*</span>
            </label>
            <input
              id="req-units"
              type="number"
              min="1"
              max="10"
              className="form-control"
              value={form.unitsRequired}
              onChange={(e) => updateField('unitsRequired', e.target.value)}
            />
          </div>

          <StateDistrictFields
            idPrefix="req-hosp"
            stateLabel="Hospital State"
            districtLabel="Hospital District"
            required={true}
            stateValue={form.state}
            districtValue={form.district}
            onStateChange={(val) => updateField('state', val)}
            onDistrictChange={(val) => updateField('district', val)}
            stateError={errors.state}
            districtError={errors.district}
          />

          <div className="form-group">
            <label className="form-label" htmlFor="req-area">
              Hospital Area / Location <span className="req">*</span>
            </label>
            <input
              id="req-area"
              type="text"
              className={`form-control ${errors.area ? 'error' : ''}`}
              placeholder="e.g. Bhowanipore, Salt Lake"
              value={form.area}
              onChange={(e) => updateField('area', e.target.value)}
            />
            {errors.area && <span className="field-error">{errors.area}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="req-date">
              Required Date <span className="req">*</span>
            </label>
            <input
              id="req-date"
              type="date"
              className={`form-control ${errors.requiredDate ? 'error' : ''}`}
              value={form.requiredDate}
              onChange={(e) => updateField('requiredDate', e.target.value)}
            />
            {errors.requiredDate && <span className="field-error">{errors.requiredDate}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="req-contact-person">
              Contact Person <span className="req">*</span>
            </label>
            <input
              id="req-contact-person"
              type="text"
              className={`form-control ${errors.contactPerson ? 'error' : ''}`}
              placeholder="Attendant or coordinator name"
              value={form.contactPerson}
              onChange={(e) => updateField('contactPerson', e.target.value)}
            />
            {errors.contactPerson && <span className="field-error">{errors.contactPerson}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="req-contact-num">
              Contact Number <span className="req">*</span>
            </label>
            <input
              id="req-contact-num"
              type="tel"
              className={`form-control ${errors.contactNumber ? 'error' : ''}`}
              placeholder="10-digit mobile number"
              value={form.contactNumber}
              onChange={(e) => updateField('contactNumber', e.target.value)}
            />
            {errors.contactNumber && <span className="field-error">{errors.contactNumber}</span>}
          </div>

          <div className="form-group full-width">
            <label className="form-label" htmlFor="req-desc">
              Emergency Description <span className="req">*</span>
            </label>
            <textarea
              id="req-desc"
              rows={3}
              className={`form-control ${errors.description ? 'error' : ''}`}
              placeholder="Briefly describe the medical urgency, ward, or requisition details..."
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
            />
            {errors.description && <span className="field-error">{errors.description}</span>}
          </div>

          <div className="form-group full-width">
            <label className="checkbox-row" htmlFor="req-urgent">
              <input
                id="req-urgent"
                type="checkbox"
                checked={form.isUrgent}
                onChange={(e) => updateField('isUrgent', e.target.checked)}
              />
              <span style={{ fontSize: '0.88rem', color: 'var(--navy)' }}>
                <strong>Mark as Critical / Urgent Emergency</strong> — Displays a
                red emergency indicator and triggers immediate alert notifications.
              </span>
            </label>
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <button type="submit" className="btn btn-primary">
            <Siren size={18} /> Submit Emergency Request
          </button>
        </div>
      </form>
    </div>
  );
}
