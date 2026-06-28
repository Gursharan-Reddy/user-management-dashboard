import { useState } from 'react';
import { Filter, X } from 'lucide-react';
import { DEPARTMENTS } from '../utils/constants';

export default function FilterPopup({ activeFilters, onApplyFilters, onClearFilters }) {
  const [isOpen, setIsOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState(activeFilters);

  const handleInputChange = (field, val) => {
    setLocalFilters(prev => ({ ...prev, [field]: val }));
  };

  const submitFilters = () => {
    onApplyFilters(localFilters);
    setIsOpen(false);
  };

  const clearFilters = () => {
    const wiped = { firstName: '', lastName: '', email: '', department: '' };
    setLocalFilters(wiped);
    onClearFilters();
    setIsOpen(false);
  };

  return (
    <div style={{ position: 'relative' }}>
      <button className="btn-action-base" style={{ background: '#e2e8f0', color: 'var(--text-main)' }} onClick={() => setIsOpen(!isOpen)}>
        <Filter size={16} /> Filter Cohorts
      </button>

      {isOpen && (
        <div style={{ position: 'absolute', right: 0, top: '2.75rem', background: 'white', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '1rem', width: '280px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', zIndex: 50 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span style={{ fontWeight: 600 }}>Filter Properties</span>
            <X size={16} style={{ cursor: 'pointer' }} onClick={() => setIsOpen(false)} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <input type="text" placeholder="First Name" value={localFilters.firstName} onChange={(e) => handleInputChange('firstName', e.target.value)} style={{ padding: '0.4rem', border: '1px solid var(--border-light)', borderRadius: '4px' }} />
            <input type="text" placeholder="Last Name" value={localFilters.lastName} onChange={(e) => handleInputChange('lastName', e.target.value)} style={{ padding: '0.4rem', border: '1px solid var(--border-light)', borderRadius: '4px' }} />
            <input type="text" placeholder="Email" value={localFilters.email} onChange={(e) => handleInputChange('email', e.target.value)} style={{ padding: '0.4rem', border: '1px solid var(--border-light)', borderRadius: '4px' }} />
            <select value={localFilters.department} onChange={(e) => handleInputChange('department', e.target.value)} style={{ padding: '0.4rem', border: '1px solid var(--border-light)', borderRadius: '4px' }}>
              <option value="">All Departments</option>
              {DEPARTMENTS.map(dept => <option key={dept} value={dept}>{dept}</option>)}
            </select>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
            <button className="btn-action-base btn-primary" style={{ flex: 1, padding: '0.35rem' }} onClick={submitFilters}>Apply</button>
            <button className="btn-action-base" style={{ flex: 1, padding: '0.35rem', background: '#f1f5f9' }} onClick={clearFilters}>Reset</button>
          </div>
        </div>
      )}
    </div>
  );
}