import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, Compass, ArrowRight, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import { getTourBySlug } from '../../data/tours/tourUtils';
import { useSEO, getTouristTripSchema } from '../../hooks/useSEO';
import Container from '../../components/ui/Container';
import Button from '../../components/ui/Button';
import {
  TourBreadcrumbs,
  TourHero,
  TourQuickInfo,
  TourOverview,
  TourHighlights,
  TourItinerary,
  TourInclusions,
  TourExclusions,
  TourPricing,
  TourInquiryForm,
  RelatedTours
} from '../../components/tour-detail';
import './TourDetails.css';

/**
 * Individual Tour Itinerary & Detail Page - Phase 07
 * Reusable dynamic page template powering every published tour in the catalog.
 */
export default function TourDetailsPage() {
  const { slug } = useParams();
  const { t } = useTranslation('tours');
  const { getLocalizedPath, currentLanguage } = useLanguage();
  const tour = getTourBySlug(slug || '', currentLanguage);

  const seoTitle = tour && tour.status === 'published'
    ? (tour.seo?.title || `${tour.title} | India con Sky`)
    : t('ui.not_found_title', { defaultValue: 'Itinerario No Encontrado | India con Sky' });

  const seoDescription = tour && tour.status === 'published'
    ? (tour.seo?.description || tour.shortDescription || tour.description)
    : t('ui.not_found_desc', { defaultValue: 'El paquete de viaje que buscas no está disponible en nuestro catálogo.' });

  const seoImage = tour?.images?.og?.src || tour?.images?.hero?.src || tour?.images?.card?.src;

  useSEO({
    title: seoTitle,
    description: seoDescription,
    canonicalPath: tour ? `/packages/${tour.slug}` : '/packages',
    image: seoImage,
    type: 'article',
    schema: tour ? getTouristTripSchema(tour, currentLanguage) : null
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!tour || tour.status !== 'published') {
    return (
      <div className="tour-not-found">
        <Container size="md">
          <div className="tour-not-found__card">
            <div className="tour-not-found__icon-box" aria-hidden="true">
              <Compass size={36} className="text-accent" />
            </div>
            <h1 className="tour-not-found__title">{t('ui.not_found_title')}</h1>
            <p className="tour-not-found__text">
              {t('ui.not_found_desc')}
            </p>
            <div className="tour-not-found__actions">
              <Button to={getLocalizedPath('/packages')} variant="primary" size="md" leftIcon={<ArrowLeft size={16} />}>
                {t('ui.back_to_packages')}
              </Button>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  const scrollToInquiry = () => {
    const el = document.getElementById('tour-inquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const hasInclusionsOrExclusions =
    (Array.isArray(tour.inclusions) && tour.inclusions.length > 0) ||
    (Array.isArray(tour.exclusions) && tour.exclusions.length > 0);

  return (
    <div className="tour-detail-page">
      {/* 1. Breadcrumbs Trail */}
      <TourBreadcrumbs tourTitle={tour.title} />

      {/* 2. Cinematic Hero Section */}
      <TourHero tour={tour} />

      {/* 3. Quick Info Metrics Strip */}
      <TourQuickInfo tour={tour} />

      {/* 4. Tour Editorial Overview */}
      <TourOverview tour={tour} />

      {/* 5. Key Highlights */}
      <TourHighlights highlights={tour.highlights} />

      {/* 6. Day-by-Day Itinerary Accordion */}
      <TourItinerary itinerary={tour.itinerary} />

      {/* 7. Inclusions & Exclusions */}
      {hasInclusionsOrExclusions && (
        <section className="tour-inclusions-exclusions" aria-label="Inclusiones y exclusiones del paquete">
          <Container size="xl">
            <div className="tour-inclusions-exclusions__grid">
              <TourInclusions inclusions={tour.inclusions} />
              <TourExclusions exclusions={tour.exclusions} />
            </div>
          </Container>
        </section>
      )}

      {/* 9. Transparent Pricing */}
      <TourPricing />

      {/* 10. Reusable Tour Inquiry Form */}
      <TourInquiryForm tour={tour} />

      {/* 11. Related Complementary Itineraries */}
      <RelatedTours currentSlug={tour.slug} />

      {/* 12. Final Closing Statement Banner */}
      <section className="packages-cta" aria-labelledby="tour-final-cta-heading">
        <div className="packages-cta__backdrop" aria-hidden="true" />
        <div className="packages-cta__glow" aria-hidden="true" />

        <Container size="lg" className="packages-cta__container">
          <div className="packages-cta__pill">
            <Sparkles size={14} className="text-accent" aria-hidden="true" />
            <span>{t('ui.final_cta_pill', { defaultValue: 'VIAJES A MEDIDA' })}</span>
          </div>

          <h2 id="tour-final-cta-heading" className="packages-cta__title">
            {t('ui.final_cta_title', { defaultValue: '¿Listo para descubrir la India?' })}
          </h2>

          <p className="packages-cta__description">
            {t('ui.final_cta_desc', { defaultValue: 'Cuéntanos cómo imaginas tu viaje y nuestro equipo te ayudará a preparar una experiencia privada totalmente personalizada.' })}
          </p>

          <div className="packages-cta__actions">
            <Button
              type="button"
              variant="primary"
              size="lg"
              onClick={scrollToInquiry}
              rightIcon={<ArrowRight size={18} />}
            >
              {t('ui.inquire_btn')}
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
