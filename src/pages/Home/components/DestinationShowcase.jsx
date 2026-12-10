import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import Container from '../../../components/ui/Container';
import SectionHeading from '../../../components/ui/SectionHeading';
import { useLanguage } from '../../../hooks/useLanguage';
import { createLocalizedPath } from '../../../utils/localizedRoutes';

/**
 * Section 05: India Destinations / Travel Inspiration
 * 4 curated regional cards with authentic photography and route shortcuts.
 * Powered completely by src/locales/{lang}/home.json.
 */
export default function DestinationShowcase() {
  const { t } = useTranslation('home');
  const { currentLanguage } = useLanguage();
  const rawDestinations = t('destinations.items', { returnObjects: true }) || [];
  const showcaseDestinations = Array.isArray(rawDestinations) ? rawDestinations.slice(0, 4) : [];
  const packagesHref = createLocalizedPath('/packages', currentLanguage);

  return (
    <section
      className="destinations-section"
      aria-labelledby="destinations-heading"
    >
      <Container size="xl">
        <SectionHeading
          eyebrow={t('destinations.eyebrow', 'UN PAÍS, MIL HISTORIAS')}
          title={t('destinations.title', 'Un viaje por los colores de India.')}
          description={t('destinations.description', 'Cada región ofrece una atmósfera singular, desde fortalezas en el desierto hasta templos sagrados y cordilleras infinitas.')}
          id="destinations-heading"
          align="center"
        />

        <div className="destinations-grid">
          {showcaseDestinations.map((dest) => (
            <Link
              key={dest.id}
              to={packagesHref}
              className="destination-card"
              aria-label={`Ver paquetes de viaje relacionados con ${dest.name}`}
            >
              {/* Background Photography & Gradient Overlay */}
              <div className="destination-card__bg" aria-hidden="true">
                {dest.image?.src && (
                  <img
                    src={dest.image.src}
                    alt={dest.image.alt || dest.name}
                    className="destination-card__img"
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </div>
              <div className="destination-card__overlay" aria-hidden="true" />

              {/* Card Content */}
              <div className="destination-card__content">
                <div className="destination-card__header">
                  <span className="destination-card__region">
                    {dest.region}
                  </span>
                  <div className="destination-card__arrow-pill" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </div>
                </div>

                <div className="destination-card__body">
                  <h3 className="destination-card__name">
                    {dest.name}
                  </h3>
                  <p className="destination-card__description">
                    {dest.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
