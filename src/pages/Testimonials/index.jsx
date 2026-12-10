import { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  TestimonialsHero,
  TestimonialCard,
  TestimonialVideoModal,
  TestimonialsPagination,
  TestimonialsEmptyState,
  TestimonialsCTA
} from '../../components/testimonials';
import { useSEO } from '../../hooks/useSEO';
import './Testimonials.css';

const PAGE_SIZE = 6;

/**
 * TestimonialsPage (Phase 09 / Phase 14)
 * Presents authentic traveler reviews, verified source badges, video testimonials,
 * robust pagination, and principled zero-fabrication SEO.
 * Powered completely by src/locales/{lang}/testimonials.json.
 */
export default function TestimonialsPage() {
  const { t } = useTranslation('testimonials');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeVideo, setActiveVideo] = useState(null);

  useSEO({
    title: t('seo.title'),
    description: t('seo.description'),
    canonicalPath: '/testimonials'
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Retrieve localized testimonials items
  const testimonials = useMemo(() => {
    const raw = t('items', { returnObjects: true });
    return Array.isArray(raw) ? raw : [];
  }, [t]);

  // Scroll to top on page change
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 200, behavior: 'smooth' });
  };

  // Pagination calculation
  const totalItems = testimonials.length;
  const totalPages = Math.ceil(totalItems / PAGE_SIZE);

  const paginatedTestimonials = useMemo(() => {
    if (totalItems === 0) return [];
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    return testimonials.slice(startIndex, startIndex + PAGE_SIZE);
  }, [testimonials, totalItems, currentPage]);

  return (
    <main className="testimonials-page" id="main-content">
      {/* 1. Cinematic Hero Section */}
      <TestimonialsHero />

      {/* 2. Main Content Section: Grid or Empty State */}
      <section className="testimonials-section" aria-label={t('hero.title', { defaultValue: 'Testimonios de Viajeros' })}>
        <div className="testimonials-container">
          {totalItems === 0 ? (
            <TestimonialsEmptyState />
          ) : (
            <>
              <div className="testimonials-grid">
                {paginatedTestimonials.map((testimonial) => (
                  <TestimonialCard
                    key={testimonial.id}
                    testimonial={testimonial}
                    onPlayVideo={(item) => setActiveVideo(item)}
                  />
                ))}
              </div>

              {/* Accessible Pagination (only shown if > 1 page) */}
              <TestimonialsPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      </section>

      {/* 3. Action-Driving Closer */}
      <TestimonialsCTA />

      {/* 4. Accessible Video Modal Player */}
      <TestimonialVideoModal
        isOpen={Boolean(activeVideo)}
        testimonial={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </main>
  );
}
