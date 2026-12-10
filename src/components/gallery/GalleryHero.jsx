import { Link } from 'react-router-dom';
import { Camera, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import Container from '../ui/Container';
import { IMAGE_ASSETS } from '../../data/images/imageAssets';

/**
 * Gallery Page - Cinematic Hero Section
 * High-impact introductory header with breadcrumb navigation and verified photography.
 */
export default function GalleryHero() {
  const { t } = useTranslation(['gallery', 'common']);
  const { getLocalizedPath } = useLanguage();
  const heroImage = IMAGE_ASSETS.hero.gallery;

  return (
    <section className="gallery-hero" aria-label="Introducción a la galería fotográfica de la India">
      {/* Background Photography & Deep Midnight Overlays */}
      <div className="gallery-hero__backdrop" aria-hidden="true">
        {heroImage?.src && (
          <img
            src={heroImage.src}
            alt={heroImage.alt}
            className="gallery-hero__bg-image"
            loading="eager"
            decoding="async"
          />
        )}
        <div className="gallery-hero__gradient-overlay" />
        <div className="gallery-hero__glow" />
      </div>

      <Container size="xl" className="gallery-hero__container">
        {/* Accessible Breadcrumbs */}
        <nav aria-label="Miga de pan" className="gallery-hero__breadcrumbs">
          <ol className="gallery-hero__breadcrumbs-list">
            <li>
              <Link to={getLocalizedPath('/')} className="gallery-hero__breadcrumb-link">
                {t('nav.home', { ns: 'common' })}
              </Link>
            </li>
            <li aria-hidden="true" className="gallery-hero__breadcrumb-separator">
              <ChevronRight size={14} />
            </li>
            <li aria-current="page" className="gallery-hero__breadcrumb-current">
              {t('nav.gallery', { ns: 'common' })}
            </li>
          </ol>
        </nav>

        {/* Decorative Pill */}
        <div className="gallery-hero__badge-wrap">
          <span className="gallery-hero__eyebrow">
            <Camera size={14} aria-hidden="true" />
            <span>{t('hero.eyebrow')}</span>
          </span>
        </div>

        {/* Main H1 Title */}
        <h1 className="gallery-hero__title">
          {t('hero.title')}
        </h1>

        {/* Lead Subtitle */}
        <p className="gallery-hero__subtitle">
          {t('hero.description')}
        </p>
      </Container>
    </section>
  );
}

