import React from 'react';
import { RotateCcw, Search } from 'lucide-react';
import { BLOOD_GROUPS } from '../data/demoData';
import StateDistrictFields from './StateDistrictFields';

export default function SearchFilters({
  filters,
  onFilterChange,
  onReset,
  resultCount,
}) {
  return (
    <div className="filter-panel">
      <div className="filter-grid">
        <div className="form-group">
          <label className="form-label" htmlFor="filter-name">
            Search Donor Name or Area
          </label>
          <div style={{ position: 'relative' }}>
            <input
              id="filter-name"
              type="text"
              className="form-control"
              placeholder="e.g. Ananya, Salt Lake, Jadavpur..."
              value={filters.query}
              onChange={(e) => onFilterChange('query', e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="filter-blood">
            Blood Group
          </label>
          <select
            id="filter-blood"
            className="form-control"
            value={filters.bloodGroup}
            onChange={(e) => onFilterChange('bloodGroup', e.target.value)}
          >
            <option value="">All Blood Groups</option>
            {BLOOD_GROUPS.map((bg) => (
              <option key={bg} value={bg}>
                {bg}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="filter-availability">
            Availability
          </label>
          <select
            id="filter-availability"
            className="form-control"
            value={filters.availability}
            onChange={(e) => onFilterChange('availability', e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Available">Available Only</option>
            <option value="Unavailable">Unavailable</option>
          </select>
        </div>

        <StateDistrictFields
          idPrefix="filter"
          stateLabel="Filter by State"
          districtLabel="Filter by District"
          stateValue={filters.state}
          districtValue={filters.district}
          onStateChange={(val) => onFilterChange('state', val)}
          onDistrictChange={(val) => onFilterChange('district', val)}
          includeAllOption={true}
          allStateLabel="All States / UTs"
          allDistrictLabel="All Districts"
        />

        <div className="form-group">
          <label className="form-label" htmlFor="filter-sort">
            Sort Results
          </label>
          <select
            id="filter-sort"
            className="form-control"
            value={filters.sortBy}
            onChange={(e) => onFilterChange('sortBy', e.target.value)}
          >
            <option value="relevance">Smart Match (Available First)</option>
            <option value="name">Name (A–Z)</option>
            <option value="donations">Most Verified Donations</option>
          </select>
        </div>
      </div>

      <div className="filter-actions">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem' }}>
          <Search size={16} color="var(--primary)" />
          <span>
            Showing <strong>{resultCount}</strong> matching donor(s)
          </span>
        </div>

        <button type="button" className="btn btn-sm btn-secondary" onClick={onReset}>
          <RotateCcw size={14} /> Reset Filters
        </button>
      </div>
    </div>
  );
}
