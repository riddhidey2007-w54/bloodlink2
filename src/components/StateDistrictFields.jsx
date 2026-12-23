import React from 'react';
import { INDIAN_STATES, getDistrictsByState } from '../data/indiaLocations';

/**
 * Reusable dependent State & District dropdown pair.
 * Automatically clears district when state changes.
 * On mobile, stacks vertically via .form-grid or parent grid.
 */
export default function StateDistrictFields({
  stateValue,
  districtValue,
  onStateChange,
  onDistrictChange,
  stateLabel = 'State',
  districtLabel = 'District',
  required = false,
  stateError = '',
  districtError = '',
  includeAllOption = false,
  allStateLabel = 'All States',
  allDistrictLabel = 'All Districts',
  idPrefix = 'loc',
}) {
  const districts = getDistrictsByState(stateValue);

  const handleStateChange = (e) => {
    const nextState = e.target.value;
    onStateChange(nextState);
    if (districtValue) {
      onDistrictChange('');
    }
  };

  return (
    <>
      <div className="form-group">
        <label className="form-label" htmlFor={`${idPrefix}-state`}>
          {stateLabel}
          {required && <span className="req">*</span>}
        </label>
        <select
          id={`${idPrefix}-state`}
          className={`form-control ${stateError ? 'error' : ''}`}
          value={stateValue}
          onChange={handleStateChange}
          aria-required={required}
        >
          <option value="">
            {includeAllOption ? allStateLabel : 'Select State / Union Territory'}
          </option>
          {INDIAN_STATES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
        {stateError && <span className="field-error">{stateError}</span>}
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor={`${idPrefix}-district`}>
          {districtLabel}
          {required && <span className="req">*</span>}
        </label>
        <select
          id={`${idPrefix}-district`}
          className={`form-control ${districtError ? 'error' : ''}`}
          value={districtValue}
          onChange={(e) => onDistrictChange(e.target.value)}
          disabled={!stateValue}
          aria-required={required}
        >
          <option value="">
            {!stateValue
              ? 'Select state first'
              : includeAllOption
              ? allDistrictLabel
              : 'Select District'}
          </option>
          {districts.map((dist) => (
            <option key={dist} value={dist}>
              {dist}
            </option>
          ))}
        </select>
        {districtError && <span className="field-error">{districtError}</span>}
      </div>
    </>
  );
}
