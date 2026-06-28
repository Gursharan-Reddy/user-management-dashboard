import { Edit2, Trash2 } from 'lucide-react';

export default function UserRow({ user, onEdit, onDelete }) {
  return (
    <tr>
      <td><strong>{user.id}</strong></td>
      <td>{user.firstName}</td>
      <td>{user.lastName}</td>
      <td style={{ color: '#2563eb' }}>{user.email}</td>
      <td>
        <span style={{ padding: '0.25rem 0.5rem', borderRadius: '4px', background: '#f1f5f9', fontSize: '0.85rem', fontWeight: 500 }}>
          {user.department}
        </span>
      </td>
      <td>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn-action-base" style={{ background: '#f1f5f9', color: 'var(--text-main)', padding: '0.35rem 0.65rem' }} onClick={() => onEdit(user)}>
            <Edit2 size={14} /> Edit
          </button>
          <button className="btn-action-base" style={{ background: '#fef2f2', color: 'var(--danger-color)', padding: '0.35rem 0.65rem' }} onClick={() => onDelete(user.id)}>
            <Trash2 size={14} /> Delete
          </button>
        </div>
      </td>
    </tr>
  );
}