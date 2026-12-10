import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Container from '../ui/Container';

/**
 * Gallery Page - Pagination Controls Component
 * Automatically hidden when totalPages <= 1.
 * Powered completely by src/locales/{lang}/gallery.json.
 */
export default function GalleryPagination({ currentPage, totalPages, onPageChange }) {
  const { t } = useTranslation('gallery');
  if (totalPages <= 1) return null;

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="gallery-pagination" aria-label={t('ui.pagination_aria', { defaultValue: 'Paginación de la galería' })}>
      <Container size="xl" className="gallery-pagination__container">
        {/* Previous Button */}
        <button
          type="button"
          className="gallery-pagination__btn gallery-pagination__btn--arrow"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label={t('ui.prev_aria', { defaultValue: 'Página anterior' })}
        >
          <ChevronLeft size={18} aria-hidden="true" />
          <span className="gallery-pagination__arrow-text">{t('ui.prev_page', { defaultValue: 'Anterior' })}</span>
        </button>

        {/* Numeric Buttons */}
        <div className="gallery-pagination__numbers" role="list">
          {pageNumbers.map((num) => {
            const isCurrent = num === currentPage;
            return (
              <button
                key={num}
                type="button"
                className={`gallery-pagination__number ${isCurrent ? 'is-active' : ''}`}
                onClick={() => onPageChange(num)}
                aria-current={isCurrent ? 'page' : undefined}
                aria-label={t('ui.page_aria', { num, defaultValue: `Ir a la página ${num}` })}
              >
                {num}
              </button>
            );
          })}
        </div>

        {/* Next Button */}
        <button
          type="button"
          className="gallery-pagination__btn gallery-pagination__btn--arrow"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label={t('ui.next_aria', { defaultValue: 'Página siguiente' })}
        >
          <span className="gallery-pagination__arrow-text">{t('ui.next_page', { defaultValue: 'Siguiente' })}</span>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </Container>
    </nav>
  );
}
