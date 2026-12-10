import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Container from '../ui/Container';

/**
 * Testimonials Page - Pagination Controls Component
 * Automatically hidden when totalPages <= 1.
 * Powered completely by src/locales/{lang}/testimonials.json.
 */
export default function TestimonialsPagination({ currentPage, totalPages, onPageChange }) {
  const { t } = useTranslation('testimonials');
  if (totalPages <= 1) return null;

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="testimonials-pagination" aria-label={t('ui.pagination_aria', { defaultValue: 'Paginación de testimonios' })}>
      <Container size="xl" className="testimonials-pagination__container">
        <button
          type="button"
          className="testimonials-pagination__btn testimonials-pagination__btn--arrow"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label={t('ui.prev_aria', { defaultValue: 'Página anterior de testimonios' })}
        >
          <ChevronLeft size={18} aria-hidden="true" />
          <span className="testimonials-pagination__arrow-text">{t('ui.prev_page', { defaultValue: 'Anterior' })}</span>
        </button>

        <div className="testimonials-pagination__numbers" role="list">
          {pageNumbers.map((num) => {
            const isCurrent = num === currentPage;
            return (
              <button
                key={num}
                type="button"
                className={`testimonials-pagination__number ${isCurrent ? 'is-active' : ''}`}
                onClick={() => onPageChange(num)}
                aria-current={isCurrent ? 'page' : undefined}
                aria-label={t('ui.page_aria', { num, defaultValue: `Ir a la página ${num}` })}
              >
                {num}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="testimonials-pagination__btn testimonials-pagination__btn--arrow"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label={t('ui.next_aria', { defaultValue: 'Página siguiente de testimonios' })}
        >
          <span className="testimonials-pagination__arrow-text">{t('ui.next_page', { defaultValue: 'Siguiente' })}</span>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </Container>
    </nav>
  );
}
