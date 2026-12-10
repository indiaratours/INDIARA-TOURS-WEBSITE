import { useTranslation } from 'react-i18next';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from '../../../components/ui/Container';
import SectionHeading from '../../../components/ui/SectionHeading';
import Badge from '../../../components/ui/Badge';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import { getPublishedTours } from '../../../data/tours/tourUtils';
import { useLanguage } from '../../../hooks/useLanguage';
import { createLocalizedPath } from '../../../utils/localizedRoutes';

/**
 * Section 04: Featured Travel Experiences
 * Fetches and displays the exact same tour catalog data as the Packages page,
 * showing the first 3 published tours with complete localized records, imagery,
 * metadata, pricing notice, and route shortcuts.
 */
export default function FeaturedExperiences() {
  const { t } = useTranslation(['home', 'tours', 'packages', 'common']);
  const { currentLanguage } = useLanguage();
  const firstThreeTours = getPublishedTours(currentLanguage).slice(0, 3);
  const packagesHref = createLocalizedPath('/packages', currentLanguage);

  return (
    <section className="featured-tours-section" aria-labelledby="featured-tours-heading">
      <Container size="xl">
        <SectionHeading
          eyebrow={t('featured.eyebrow', { ns: 'home', defaultValue: 'DESCUBRE INDIA' })}
          title={t('featured.title', { ns: 'home', defaultValue: 'Viajes que despiertan emociones.' })}
          description={t('featured.description', {
            ns: 'home',
            defaultValue: 'Una selección cuidada de itinerarios diseñados para descubrir la riqueza monumental, cultural y paisajística de la India.'
          })}
          id="featured-tours-heading"
          align="center"
        />

        <div className="featured-tours-grid">
          {firstThreeTours.map((tour) => {
            const cardImage = tour.images?.card || (tour.image ? { src: tour.image, alt: tour.title } : null);
            const tourDetailHref = createLocalizedPath(`/packages/${tour.slug}`, currentLanguage);
            const styles = Array.isArray(tour.travelStyle) ? tour.travelStyle : [tour.travelStyle].filter(Boolean);

            return (
              <Card
                key={tour.id}
                variant="default"
                padding="none"
                className="tour-card"
              >
                {/* Visual Card Banner Header with Authentic Photography & Badges */}
                <div className="tour-card__banner">
                  {cardImage?.src && (
                    <img
                      src={cardImage.src}
                      alt={cardImage.alt || tour.title}
                      className="tour-card__img"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <div className="tour-card__gradient" />
                  <div className="tour-card__badges">
                    {tour.category && (
                      <Badge variant="accent" size="sm">
                        {t(`filters.${tour.category}`, { ns: 'packages', defaultValue: tour.category })}
                      </Badge>
                    )}
                    {tour.featured && (
                      <span className="tour-card__featured-pill">
                        <Sparkles size={11} aria-hidden="true" />
                        <span>{t('card.badge_default', { ns: 'packages', defaultValue: 'Destacado' })}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="tour-card__body">
                  <div className="tour-card__meta">
                    <span className="tour-card__duration">
                      <Calendar size={14} className="text-accent" aria-hidden="true" />
                      <span>{tour.duration}</span>
                    </span>
                    {tour.region && (
                      <span className="tour-card__region">{tour.region}</span>
                    )}
                  </div>

                  <h3 className="tour-card__title">
                    <Link to={tourDetailHref}>
                      {tour.title}
                    </Link>
                  </h3>

                  <p className="tour-card__description">
                    {tour.shortDescription || tour.subtitle || tour.description}
                  </p>

                  {/* Travel Style Tags */}
                  {styles.length > 0 && (
                    <div className="tour-card__tags">
                      {styles.slice(0, 3).map((st) => (
                        <span key={st} className="tour-card__tag">
                          {st}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Footer Actions with Truthful Pricing Box */}
                <div className="tour-card__footer">
                  <div className="tour-card__price-box">
                    <span className="tour-card__price-label">
                      {t('card.price_label', { ns: 'packages', defaultValue: 'Precio' })}
                    </span>
                    <span className="tour-card__price-value">
                      {t('card.price_value', { ns: 'packages', defaultValue: 'A consultar' })}
                    </span>
                    <span className="tour-card__price-note">
                      {t('card.price_note', { ns: 'packages', defaultValue: 'Itinerario privado y personalizado' })}
                    </span>
                  </div>

                  <div className="tour-card__action">
                    <Button
                      to={tourDetailHref}
                      variant="outline"
                      size="sm"
                      rightIcon={<ArrowRight size={14} />}
                      className="tour-card__cta-btn"
                    >
                      {t('card.view_details', { ns: 'packages', defaultValue: 'Ver Itinerario Completo' })}
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Closing Action for Section */}
        <div className="featured-tours-action">
          <Button
            to={packagesHref}
            variant="outline"
            size="lg"
            rightIcon={<ArrowRight size={18} />}
          >
            {t('featured.btn_all', { ns: 'home', defaultValue: 'Ver Todos los Paquetes' })}
          </Button>
        </div>
      </Container>
    </section>
  );
}
