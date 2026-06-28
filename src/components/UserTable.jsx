import { ArrowUpDown } from 'lucide-react';
import UserRow from './UserRow';

export default function UserTable({ users, sortField, sortOrder, onSort, onEdit, onDelete }) {
  const headers = [
    { key: 'id', label: 'ID' },
    { key: 'firstName', label: 'First Name' },
    { key: 'lastName', label: 'Last Name' },
    { key: 'email', label: 'Email Endpoint' },
    { key: 'department', label: 'Department Alignment' }
  ];

  return (
    <div className="table-responsive-wrapper">
      <table className="custom-dashboard-table">
        <thead>
          <tr>
            {headers.map(header => (
              <th key={header.key} onClick={() => onSort(header.key)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  {header.label}
                  <ArrowUpDown 
                    size={14} 
                    style={{ 
                      color: sortField === header.key ? 'var(--primary-color)' : '#94a3b8',
                      transform: sortField === header.key && sortOrder === 'desc' ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.2s ease'
                    }} 
                  />
                </div>
              </th>
            ))}
            <th style={{ cursor: 'default' }}>Actions Control Panel</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map(user => (
              <UserRow key={user.id} user={user} onEdit={onEdit} onDelete={onDelete} />
            ))
          ) : (
            <tr>
              <td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                No explicit target entries match the chosen parameters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}