import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange }) {
  return (
    <div style={{ position: 'relative', flex: 1 }}>
      <Search size={18} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
      <input
        type="text"
        placeholder="Search workflows by first name, last name, or email details..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: '100%', padding: '0.5rem 0.5rem 0.5rem 2.5rem', borderRadius: '6px', border: '1px solid var(--border-light)' }}
      />
    </div>
  );
}