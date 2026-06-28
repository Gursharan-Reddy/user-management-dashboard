import { AlertTriangle } from 'lucide-react';

export default function ConfirmDelete({ onClose, onConfirm }) {
  return (
    <div className="modal-overlay-backdrop">
      <div className="modal-content-card" style={{ borderTop: '4px solid var(--danger-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <AlertTriangle color="var(--danger-color)" size={24} />
          <h3 style={{ margin: 0 }}>Confirm Destructive Operation</h3>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          Are you absolutely sure you want to drop this user entry from state parameters? This action cannot be undone.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
          <button className="btn-action-base" style={{ background: '#f1f5f9' }} onClick={onClose}>Cancel Operation</button>
          <button className="btn-action-base btn-danger" onClick={onConfirm}>Confirm Deletion</button>
        </div>
      </div>
    </div>
  );
}