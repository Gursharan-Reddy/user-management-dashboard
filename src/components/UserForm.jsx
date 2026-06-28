import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { DEPARTMENTS } from '../utils/constants';
import { validateUserForm } from '../utils/validators';

export default function UserForm({ user, onClose, onSave }) {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', department: 'Engineering' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      /* eslint-disable-next-line react-hooks/set-state-in-effect */
      setFormData(user);
    } else {

      setFormData({ firstName: '', lastName: '', email: '', department: 'Engineering' });
    }
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateUserForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSave(formData);
  };

  return (
    <div className="modal-overlay-backdrop">
      <div className="modal-content-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <h3 style={{ margin: 0 }}>{user ? 'Modify Operational Record' : 'Create User Entry'}</h3>
          <X size={20} style={{ cursor: 'pointer' }} onClick={onClose} />
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-layout-group">
            <label>First Name</label>
            <input type="text" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} />
            {errors.firstName && <div className="input-error-msg">{errors.firstName}</div>}
          </div>
          <div className="form-layout-group">
            <label>Last Name</label>
            <input type="text" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} />
            {errors.lastName && <div className="input-error-msg">{errors.lastName}</div>}
          </div>
          <div className="form-layout-group">
            <label>Email Endpoint Address</label>
            <input type="text" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            {errors.email && <div className="input-error-msg">{errors.email}</div>}
          </div>
          <div className="form-layout-group">
            <label>Department Core Alignment</label>
            <select value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})}>
              {DEPARTMENTS.map(dept => <option key={dept} value={dept}>{dept}</option>)}
            </select>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
            <button type="button" className="btn-action-base" style={{ background: '#f1f5f9' }} onClick={onClose}>Abort</button>
            <button type="submit" className="btn-action-base btn-primary">Commit Operational Record</button>
          </div>
        </form>
      </div>
    </div>
  );
}