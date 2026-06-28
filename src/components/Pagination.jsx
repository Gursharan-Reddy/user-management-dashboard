import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DEFAULTS } from '../utils/constants';

export default function Pagination({ totalEntries, currentPage, pageSize, onPageChange, onPageSizeChange }) {
  const totalPages = Math.ceil(totalEntries / pageSize) || 1;

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
        <span>Show</span>
        <select value={pageSize} onChange={(e) => onPageSizeChange(Number(e.target.value))} style={{ padding: '0.25rem', borderRadius: '4px', border: '1px solid var(--border-light)' }}>
          {DEFAULTS.PAGE_SIZE_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
        <span style={{ color: 'var(--text-muted)' }}>entries out of {totalEntries} total parameters.</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
        <button className="btn-action-base" style={{ padding: '0.35rem' }} disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}>
          <ChevronLeft size={16} />
        </button>
        <span style={{ fontSize: '0.875rem', padding: '0 0.75rem' }}>Page <strong>{currentPage}</strong> of {totalPages}</span>
        <button className="btn-action-base" style={{ padding: '0.35rem' }} disabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)}>
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}