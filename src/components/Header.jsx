import { Plus, Users } from 'lucide-react';

export default function Header({ onAddClick }) {
  return (
    <header className="controls-bar" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ background: 'var(--primary-color)', color: 'white', padding: '0.5rem', borderRadius: '8px' }}>
          <Users size={24} />
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.5rem' }}>User Management Hub</h1>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.875rem' }}>Perform real-time administrative system actions.</p>
        </div>
      </div>
      <button className="btn-action-base btn-primary" onClick={onAddClick}>
        <Plus size={16} /> Add New User
      </button>
    </header>
  );
}