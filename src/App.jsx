import { useState, useMemo } from 'react';
import { useUsers } from './hooks/useUsers';
import { postRemoteUser, putRemoteUser, deleteRemoteUser } from './api/userService';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FilterPopup from './components/FilterPopup';
import UserTable from './components/UserTable';
import Pagination from './components/Pagination';
import UserForm from './components/UserForm';
import ConfirmDelete from './components/ConfirmDelete';
import './styles/Dashboard.css';

export default function App() {
  const { users, setUsers, isLoading, error } = useUsers();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({ firstName: '', lastName: '', email: '', department: '' });
  
  const [sortField, setSortField] = useState('id');
  const [sortOrder, setSortOrder] = useState('asc');

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [formModal, setFormModal] = useState({ isOpen: false, targetUser: null });
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, targetId: null });
  const [localNetworkError, setLocalNetworkError] = useState(null);

  const processedUsers = useMemo(() => {
    return users
      .filter(user => {
        const matchesSearch = 
          user.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          user.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          user.email.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesFilters =
          user.firstName.toLowerCase().includes(filters.firstName.toLowerCase()) &&
          user.lastName.toLowerCase().includes(filters.lastName.toLowerCase()) &&
          user.email.toLowerCase().includes(filters.email.toLowerCase()) &&
          (filters.department === '' || user.department === filters.department);

        return matchesSearch && matchesFilters;
      })
      .sort((a, b) => {
        let valueA = a[sortField];
        let valueB = b[sortField];

        if (typeof valueA === 'string') {
          return sortOrder === 'asc' 
            ? valueA.localeCompare(valueB) 
            : valueB.localeCompare(valueA);
        }
        return sortOrder === 'asc' ? valueA - valueB : valueB - valueA;
      });
  }, [users, searchQuery, filters, sortField, sortOrder]);

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return processedUsers.slice(start, start + pageSize);
  }, [processedUsers, currentPage, pageSize]);

  const handleSortChange = (field) => {
    if (sortField === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleSaveUser = async (formData) => {
    setLocalNetworkError(null);
    try {
      if (formModal.targetUser) {
        await putRemoteUser(formModal.targetUser.id, formData);
        setUsers(prev => prev.map(u => u.id === formModal.targetUser.id ? formData : u));
      } else {
        const mockNewId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
        const newRecord = { ...formData, id: mockNewId };
        await postRemoteUser(newRecord);
        setUsers(prev => [newRecord, ...prev]);
      }
      setFormModal({ isOpen: false, targetUser: null });
    } catch (err) {
      console.error('Failed network execution write path:', err);
      setLocalNetworkError('Failed to execute the remote API network persistence write operation.');
    }
  };

  const handleConfirmDelete = async () => {
    setLocalNetworkError(null);
    try {
      await deleteRemoteUser(deleteModal.targetId);
      setUsers(prev => prev.filter(u => u.id !== deleteModal.targetId));
      setDeleteModal({ isOpen: false, targetId: null });
      setCurrentPage(1);
    } catch (err) {
      console.error('Failed delete path:', err);
      setLocalNetworkError('Unable to remove remote server reference.');
    }
  };

  return (
    <div className="dashboard-container">
      <Header onAddClick={() => setFormModal({ isOpen: true, targetUser: null })} />

      <div className="controls-bar" style={{ marginTop: '1.5rem' }}>
        <div className="search-filter-group">
          <SearchBar value={searchQuery} onChange={(val) => { setSearchQuery(val); setCurrentPage(1); }} />
          <FilterPopup activeFilters={filters} onApplyFilters={(f) => { setFilters(f); setCurrentPage(1); }} onClearFilters={() => setFilters({ firstName: '', lastName: '', email: '', department: '' })} />
        </div>
      </div>

      {(error || localNetworkError) && (
        <div style={{ background: '#fef2f2', border: '1px solid var(--danger-color)', color: 'var(--danger-color)', padding: '1rem', borderRadius: '6px', marginBottom: '1rem' }}>
          {error || localNetworkError}
        </div>
      )}

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          Loading application engine metrics data components...
        </div>
      ) : (
        <>
          <UserTable 
            users={paginatedUsers} 
            sortField={sortField} 
            sortOrder={sortOrder} 
            onSort={handleSortChange}
            onEdit={(user) => setFormModal({ isOpen: true, targetUser: user })}
            onDelete={(id) => setDeleteModal({ isOpen: true, targetId: id })}
          />
          <Pagination 
            totalEntries={processedUsers.length} 
            currentPage={currentPage} 
            pageSize={pageSize} 
            onPageChange={setCurrentPage} 
            onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); }} 
          />
        </>
      )}

      {formModal.isOpen && (
        <UserForm user={formModal.targetUser} onClose={() => setFormModal({ isOpen: false, targetUser: null })} onSave={handleSaveUser} />
      )}

      {deleteModal.isOpen && (
        <ConfirmDelete onClose={() => setDeleteModal({ isOpen: false, targetId: null })} onConfirm={handleConfirmDelete} />
      )}
    </div>
  );
}