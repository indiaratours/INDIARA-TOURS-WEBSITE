import { Link } from 'react-router-dom';
import { Compass, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import Container from '../ui/Container';
import { IMAGE_ASSETS } from '../../data/images/imageAssets';

/**
 * Packages Listing Page - Hero Section
 * Premium introductory header with breadcrumb navigation, high-contrast imagery, and Spanish copy.
 */
export default function PackagesHero() {
  const { t } = useTranslation(['packages', 'common']);
  const { getLocalizedPath } = useLanguage();
  const heroImage = IMAGE_ASSETS.hero.packages;

  return (
    <section className="packages-hero" aria-label="Introducción a los viajes por la India">
      {/* Background Photography & Deep Midnight Overlays */}
      <div className="packages-hero__backdrop" aria-hidden="true">
        {heroImage?.src && (
          <img
            src={heroImage.src}
            alt={heroImage.alt}
            className="packages-hero__bg-image"
            loading="eager"
            decoding="async"
          />
        )}
        <div className="packages-hero__gradient-overlay" />
        <div className="packages-hero__glow" />
      </div>

      <Container size="xl" className="packages-hero__container">
        {/* Accessible Breadcrumb Trail */}
        <nav aria-label="Miga de pan" className="packages-hero__breadcrumbs">
          <ol className="packages-hero__breadcrumbs-list">
            <li>
              <Link to={getLocalizedPath('/')} className="packages-hero__breadcrumb-link">
                {t('nav.home', { ns: 'common' })}
              </Link>
            </li>
            <li aria-hidden="true" className="packages-hero__breadcrumb-separator">
              <ChevronRight size={14} />
            </li>
            <li aria-current="page" className="packages-hero__breadcrumb-current">
              {t('nav.packages', { ns: 'common' })}
            </li>
          </ol>
        </nav>

        {/* Decorative Pill */}
        <div className="packages-hero__badge-wrap">
          <span className="packages-hero__eyebrow">
            <Compass size={14} aria-hidden="true" />
            <span>{t('hero.eyebrow')}</span>
          </span>
        </div>

        {/* Main H1 Title */}
        <h1 className="packages-hero__title">
          {t('hero.title')}
        </h1>

        {/* Lead Subtitle */}
        <p className="packages-hero__subtitle">
          {t('hero.description')}
        </p>
      </Container>
    </section>
  );
}

