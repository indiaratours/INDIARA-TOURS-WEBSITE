import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Container from '../ui/Container';

/**
 * Packages Listing Page - Accessible Pagination Controls
 * Hidden automatically when totalPages <= 1.
 * Powered completely by src/locales/{lang}/packages.json.
 */
export default function PackagesPagination({ currentPage, totalPages, onPageChange }) {
  const { t } = useTranslation('packages');

  if (totalPages <= 1) return null;

  // Generate array of page numbers [1, 2, ..., totalPages]
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="packages-pagination" aria-label={t('pagination.aria', { defaultValue: 'Paginación de resultados' })}>
      <Container size="xl" className="packages-pagination__container">
        {/* Previous Page Button */}
        <button
          type="button"
          className="packages-pagination__btn packages-pagination__btn--arrow"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label={t('pagination.prev_aria', { defaultValue: 'Página anterior' })}
        >
          <ChevronLeft size={18} aria-hidden="true" />
          <span className="packages-pagination__arrow-text">{t('pagination.prev', { defaultValue: 'Anterior' })}</span>
        </button>

        {/* Numeric Page Buttons */}
        <div className="packages-pagination__numbers" role="list">
          {pageNumbers.map((num) => {
            const isCurrent = num === currentPage;
            return (
              <button
                key={num}
                type="button"
                className={`packages-pagination__number ${isCurrent ? 'is-active' : ''}`}
                onClick={() => onPageChange(num)}
                aria-current={isCurrent ? 'page' : undefined}
                aria-label={t('pagination.page_aria', { num, defaultValue: `Ir a la página ${num}` })}
              >
                {num}
              </button>
            );
          })}
        </div>

        {/* Next Page Button */}
        <button
          type="button"
          className="packages-pagination__btn packages-pagination__btn--arrow"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label={t('pagination.next_aria', { defaultValue: 'Página siguiente' })}
        >
          <span className="packages-pagination__arrow-text">{t('pagination.next', { defaultValue: 'Siguiente' })}</span>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </Container>
    </nav>
  );
}
