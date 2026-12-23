import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, ShieldAlert } from 'lucide-react';
import { BLOOD_GROUPS, DEPARTMENTS, YEARS_SEMESTERS } from '../data/demoData';
import { useBloodLink } from '../context/BloodLinkContext';
import StateDistrictFields from './StateDistrictFields';

const INITIAL_FORM = {
  fullName: '',
  collegeId: '',
  email: '',
  mobile: '',
  bloodGroup: '',
  department: '',
  yearSemester: '',
  state: '',
  district: '',
  area: '',
  lastDonationDate: '',
  availabilityStatus: 'Available',
  consentGiven: false,
};

export default function RegistrationForm({ onSuccess }) {
  const { registerDonor } = useBloodLink();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successDonor, setSuccessDonor] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (serverError) setServerError('');
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!form.collegeId.trim()) nextErrors.collegeId = 'College ID / Registration Number is required.';
    if (!form.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const cleanMobile = form.mobile.replace(/\D/g, '');
    if (!cleanMobile) {
      nextErrors.mobile = 'Mobile number is required.';
    } else if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }

    if (!form.bloodGroup) nextErrors.bloodGroup = 'Please select your blood group.';
    if (!form.department) nextErrors.department = 'Please select your department.';
    if (!form.yearSemester) nextErrors.yearSemester = 'Please select your year / semester.';
    if (!form.state) nextErrors.state = 'Please select your state';
    if (!form.district) nextErrors.district = 'Please select your district';
    if (!form.area.trim()) nextErrors.area = 'Please enter your area / campus location.';
    if (!form.consentGiven) {
      nextErrors.consentGiven = 'Consent is required to participate in the donor network.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setTimeout(() => {
      const result = registerDonor({
        ...form,
        mobile: form.mobile.replace(/\D/g, ''),
      });
      setSubmitting(false);

      if (!result.success) {
        setServerError(result.error);
        return;
      }

      setSuccessDonor(result.donor);
      setForm(INITIAL_FORM);
      if (onSuccess) onSuccess(result.donor);
    }, 300);
  };

  return (
    <div className="card">
      <div className="alert alert-info" style={{ marginBottom: 22 }}>
        <ShieldAlert size={20} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>Medical Eligibility Notice:</strong> Submitting this form
          registers you as a volunteer contact in the BloodLink network.
          BloodLink does not automatically declare anyone medically eligible to
          donate—final eligibility must be confirmed by qualified medical
          professionals before donation.
        </div>
      </div>

      {serverError && (
        <div className="alert alert-error" role="alert">
          <AlertCircle size={18} style={{ flexShrink: 0 }} />
          <span>{serverError}</span>
        </div>
      )}

      {successDonor && (
        <div className="alert alert-success" role="status">
          <CheckCircle2 size={18} style={{ flexShrink: 0 }} />
          <div>
            <strong>Registration Recorded!</strong> Welcome,{' '}
            {successDonor.fullName} ({successDonor.bloodGroup}) from{' '}
            {successDonor.area}, {successDonor.district}, {successDonor.state}.
            Your private ID, email, and phone remain hidden from public views.
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="reg-name">
              Full Name <span className="req">*</span>
            </label>
            <input
              id="reg-name"
              type="text"
              className={`form-control ${errors.fullName ? 'error' : ''}`}
              placeholder="e.g. Ananya Chatterjee"
              value={form.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
            />
            {errors.fullName && <span className="field-error">{errors.fullName}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-collegeId">
              College ID / Registration Number <span className="req">*</span>
            </label>
            <input
              id="reg-collegeId"
              type="text"
              className={`form-control ${errors.collegeId ? 'error' : ''}`}
              placeholder="e.g. BL-CSE-2023-045"
              value={form.collegeId}
              onChange={(e) => updateField('collegeId', e.target.value)}
            />
            {errors.collegeId && <span className="field-error">{errors.collegeId}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-email">
              Email Address <span className="req">*</span>
            </label>
            <input
              id="reg-email"
              type="email"
              className={`form-control ${errors.email ? 'error' : ''}`}
              placeholder="student@college.edu"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-mobile">
              Mobile Number <span className="req">*</span>
            </label>
            <input
              id="reg-mobile"
              type="tel"
              className={`form-control ${errors.mobile ? 'error' : ''}`}
              placeholder="10-digit mobile number"
              value={form.mobile}
              onChange={(e) => updateField('mobile', e.target.value)}
            />
            {errors.mobile && <span className="field-error">{errors.mobile}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-blood">
              Blood Group <span className="req">*</span>
            </label>
            <select
              id="reg-blood"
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
            <label className="form-label" htmlFor="reg-dept">
              Department <span className="req">*</span>
            </label>
            <select
              id="reg-dept"
              className={`form-control ${errors.department ? 'error' : ''}`}
              value={form.department}
              onChange={(e) => updateField('department', e.target.value)}
            >
              <option value="">Select Department</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {errors.department && <span className="field-error">{errors.department}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-year">
              Year / Semester <span className="req">*</span>
            </label>
            <select
              id="reg-year"
              className={`form-control ${errors.yearSemester ? 'error' : ''}`}
              value={form.yearSemester}
              onChange={(e) => updateField('yearSemester', e.target.value)}
            >
              <option value="">Select Year / Semester</option>
              {YEARS_SEMESTERS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
            {errors.yearSemester && <span className="field-error">{errors.yearSemester}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-last-date">
              Last Blood Donation Date (if any)
            </label>
            <input
              id="reg-last-date"
              type="date"
              className="form-control"
              value={form.lastDonationDate}
              onChange={(e) => updateField('lastDonationDate', e.target.value)}
            />
          </div>

          <StateDistrictFields
            idPrefix="reg"
            stateLabel="State"
            districtLabel="District"
            required={true}
            stateValue={form.state}
            districtValue={form.district}
            onStateChange={(val) => updateField('state', val)}
            onDistrictChange={(val) => updateField('district', val)}
            stateError={errors.state}
            districtError={errors.district}
          />

          <div className="form-group">
            <label className="form-label" htmlFor="reg-area">
              Area / Location <span className="req">*</span>
            </label>
            <input
              id="reg-area"
              type="text"
              className={`form-control ${errors.area ? 'error' : ''}`}
              placeholder="e.g. Salt Lake, Jadavpur, Shibpur"
              value={form.area}
              onChange={(e) => updateField('area', e.target.value)}
            />
            {errors.area && <span className="field-error">{errors.area}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-availability">
              Availability Status
            </label>
            <select
              id="reg-availability"
              className="form-control"
              value={form.availabilityStatus}
              onChange={(e) => updateField('availabilityStatus', e.target.value)}
            >
              <option value="Available">Available to Donate</option>
              <option value="Unavailable">Currently Unavailable</option>
            </select>
          </div>

          <div className="form-group full-width">
            <label className="checkbox-row" htmlFor="reg-consent">
              <input
                id="reg-consent"
                type="checkbox"
                checked={form.consentGiven}
                onChange={(e) => updateField('consentGiven', e.target.checked)}
              />
              <span style={{ fontSize: '0.88rem', color: 'var(--navy)' }}>
                <strong>Consent to Share Contact Details:</strong> I consent to
                share my contact details with authorised requesters during
                verified blood emergencies. I understand my College ID, email,
                and phone number are never displayed publicly.
              </span>
            </label>
            {errors.consentGiven && (
              <span className="field-error">{errors.consentGiven}</span>
            )}
          </div>
        </div>

        <div style={{ marginTop: 22, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Registering...' : 'Complete Donor Registration'}
          </button>
        </div>
      </form>
    </div>
  );
}
