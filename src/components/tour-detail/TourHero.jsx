import { Calendar, MapPin, Sparkles, Send, Compass } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

/**
 * Individual Tour Detail - Hero Section
 * Full-width cinematic header with verified destination imagery and instant inquiry CTA.
 */
export default function TourHero({ tour }) {
  const { t } = useTranslation(['tours', 'forms', 'packages']);
  const heroImage = tour.images?.hero || tour.images?.card;

  const scrollToInquiry = () => {
    const inquirySection = document.getElementById('tour-inquiry-form');
    if (inquirySection) {
      inquirySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const styles = Array.isArray(tour.travelStyle) ? tour.travelStyle : [tour.travelStyle].filter(Boolean);

  // Localized fields
  const title = t(`items.${tour.slug}.title`, { defaultValue: tour.title });
  const subtitle = t(`items.${tour.slug}.subtitle`, { defaultValue: tour.subtitle || tour.shortDescription });
  const duration = t(`items.${tour.slug}.duration`, { defaultValue: tour.duration });

  return (
    <section className="tour-hero" aria-label={`Detalles de ${title}`}>
      {/* Background Photography & Gradient Overlays */}
      <div className="tour-hero__backdrop" aria-hidden="true">
        {heroImage?.src && (
          <img
            src={heroImage.src}
            alt={heroImage.alt || title}
            className="tour-hero__bg-image"
            loading="eager"
            decoding="async"
          />
        )}
        <div className="tour-hero__gradient-overlay" />
        <div className="tour-hero__glow" />
      </div>

      <Container size="xl" className="tour-hero__container">
        {/* Top Badges & Highlights */}
        <div className="tour-hero__badges">
          {tour.category && (
            <Badge variant="accent" size="md">
              {t(`filters.${tour.category}`, { ns: 'packages', defaultValue: tour.category })}
            </Badge>
          )}
          {tour.featured && (
            <span className="tour-hero__featured-pill">
              <Sparkles size={13} aria-hidden="true" />
              <span>{t('ui.featured', { defaultValue: 'Itinerario Destacado' })}</span>
            </span>
          )}
        </div>

        {/* Main H1 Title */}
        <h1 className="tour-hero__title">{title}</h1>

        {/* Subtitle / Lead Statement */}
        <p className="tour-hero__subtitle">
          {subtitle}
        </p>

        {/* Primary Meta Strip */}
        <div className="tour-hero__meta-strip">
          <div className="tour-hero__meta-item">
            <Calendar size={16} className="text-accent" aria-hidden="true" />
            <span>{duration}</span>
          </div>

          <span className="tour-hero__meta-divider" aria-hidden="true">·</span>

          <div className="tour-hero__meta-item">
            <MapPin size={16} className="text-accent" aria-hidden="true" />
            <span>{tour.destination}</span>
          </div>

          {styles.length > 0 && (
            <>
              <span className="tour-hero__meta-divider" aria-hidden="true">·</span>
              <div className="tour-hero__meta-item">
                <Compass size={16} className="text-accent" aria-hidden="true" />
                <span>{styles.slice(0, 2).join(' & ')}</span>
              </div>
            </>
          )}
        </div>

        {/* Primary CTA */}
        <div className="tour-hero__actions">
          <Button
            type="button"
            variant="primary"
            size="lg"
            onClick={scrollToInquiry}
            rightIcon={<Send size={16} />}
          >
            {t('ui.inquire_btn')}
          </Button>
        </div>
      </Container>
    </section>
  );
}

