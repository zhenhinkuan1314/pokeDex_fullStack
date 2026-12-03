import React from 'react';

function getPaginationRange(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, 4, '...', totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }

  return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
}

export default function Pagination({ currentPage, totalPages, onPageChange, disabled }) {
  if (totalPages <= 1) return null;

  const pages = getPaginationRange(currentPage, totalPages);

  return (
    <nav aria-label="Pagination" className="flex items-center gap-1.5 select-none">
      <button
        type="button"
        disabled={currentPage === 1 || disabled}
        onClick={() => onPageChange(currentPage - 1)}
        className="w-8 h-8 flex items-center justify-center rounded-lg text-xs font-semibold bg-[#23274d] text-slate-200 disabled:opacity-40 hover:bg-indigo-600 transition"
      >
        &lt;
      </button>

      {pages.map((page, index) => {
        if (page === '...') {
          return (
            <span
              key={`ellipsis-${index}`}
              className="w-8 h-8 flex items-center justify-center text-xs text-slate-500"
            >
              ...
            </span>
          );
        }

        const isActive = page === currentPage;
        return (
          <button
            key={page}
            type="button"
            disabled={disabled}
            onClick={() => onPageChange(page)}
            className={`min-w-[2rem] h-8 px-2 rounded-lg text-xs font-semibold transition ${
              isActive
                ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/30'
                : 'bg-[#23274d] text-slate-300 hover:bg-indigo-600/60 hover:text-white'
            } disabled:opacity-40`}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        disabled={currentPage === totalPages || disabled}
        onClick={() => onPageChange(currentPage + 1)}
        className="w-8 h-8 flex items-center justify-center rounded-lg text-xs font-semibold bg-[#23274d] text-slate-200 disabled:opacity-40 hover:bg-indigo-600 transition"
      >
        &gt;
      </button>
    </nav>
  );
}