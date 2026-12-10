import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import './PackageCard.css';

/**
 * Packages Listing Page - Individual Tour Card Component
 * Presents verified photography, route, duration, categories, truthful pricing notice,
 * and link to the tour itinerary route.
 * Powered completely by src/locales/{lang}/packages.json & tours.json.
 */
export default function PackageCard({ tour }) {
  const { t } = useTranslation(['packages', 'tours']);
  const { getLocalizedPath } = useLanguage();
  const cardImage = tour.images?.card || (tour.image ? { src: tour.image, alt: tour.title } : null);

  // Parse localized content
  const title = t(`items.${tour.slug}.title`, { ns: 'tours', defaultValue: tour.title });
  const duration = t(`items.${tour.slug}.duration`, { ns: 'tours', defaultValue: tour.duration });
  const description = t(`items.${tour.slug}.description`, { ns: 'tours', defaultValue: tour.shortDescription || tour.subtitle || tour.description });

  // Travel styles array
  const styles = Array.isArray(tour.travelStyle) ? tour.travelStyle : [tour.travelStyle].filter(Boolean);

  const tourUrl = getLocalizedPath(`/packages/${tour.slug}`);

  return (
    <Card variant="default" padding="none" className="package-card">
      {/* Visual Header with Photography and Badges */}
      <div className="package-card__media">
        {cardImage?.src ? (
          <img
            src={cardImage.src}
            alt={cardImage.alt || title}
            className="package-card__img"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="package-card__fallback-img" />
        )}
        <div className="package-card__gradient-overlay" />

        {/* Top Badges: Category & Featured */}
        <div className="package-card__badges">
          {tour.category && (
            <Badge variant="accent" size="sm" className="package-card__category-badge">
              {t(`filters.${tour.category}`, { defaultValue: tour.category })}
            </Badge>
          )}
          {tour.featured && (
            <span className="package-card__featured-pill">
              <Sparkles size={11} aria-hidden="true" />
              <span>{t('card.badge_default', { defaultValue: 'Destacado' })}</span>
            </span>
          )}
        </div>
      </div>

      {/* Card Content Body */}
      <div className="package-card__body">
        {/* Duration Meta */}
        <div className="package-card__meta">
          <span className="package-card__duration">
            <Calendar size={14} className="text-accent" aria-hidden="true" />
            <span>{duration}</span>
          </span>
          {tour.region && <span className="package-card__region">{tour.region}</span>}
        </div>

        {/* Tour Title */}
        <h3 className="package-card__title">
          <Link to={tourUrl} className="package-card__title-link">
            {title}
          </Link>
        </h3>

        {/* Short Description */}
        <p className="package-card__description">
          {description}
        </p>

        {/* Travel Style Tags */}
        {styles.length > 0 && (
          <div className="package-card__tags">
            {styles.slice(0, 3).map((st) => (
              <span key={st} className="package-card__tag">
                {st}
              </span>
            ))}
          </div>
        )}

        {/* Price and Action Section */}
        <div className="package-card__footer">
          <div className="package-card__price-box">
            <span className="package-card__price-label">{t('card.price_label', { defaultValue: 'Precio' })}</span>
            <span className="package-card__price-value">{t('card.price_value', { defaultValue: 'A consultar' })}</span>
            <span className="package-card__price-note">{t('card.price_note', { defaultValue: 'Itinerario privado y personalizado' })}</span>
          </div>

          <div className="package-card__action">
            <Button
              to={tourUrl}
              variant="outline"
              size="sm"
              rightIcon={<ArrowRight size={14} />}
              className="package-card__cta-btn"
            >
              {t('card.view_details')}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
