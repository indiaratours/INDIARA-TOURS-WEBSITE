import { Link } from 'react-router-dom';
import { MessageSquareQuote, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import Container from '../ui/Container';
import { IMAGE_ASSETS } from '../../data/images/imageAssets';

/**
 * Testimonials Page - Cinematic Hero Section
 * Breadcrumb navigation, verified backdrop, and editorial introduction.
 */
export default function TestimonialsHero() {
  const { t } = useTranslation(['testimonials', 'common']);
  const { getLocalizedPath } = useLanguage();
  const heroImage = IMAGE_ASSETS.hero.testimonials;

  return (
    <section className="testimonials-hero" aria-label="Introducción a los testimonios de viajeros">
      {/* Background Photography & Deep Midnight Overlays */}
      <div className="testimonials-hero__backdrop" aria-hidden="true">
        {heroImage?.src && (
          <img
            src={heroImage.src}
            alt={heroImage.alt}
            className="testimonials-hero__bg-image"
            loading="eager"
            decoding="async"
          />
        )}
        <div className="testimonials-hero__gradient-overlay" />
        <div className="testimonials-hero__glow" />
      </div>

      <Container size="xl" className="testimonials-hero__container">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Miga de pan" className="testimonials-hero__breadcrumbs">
          <ol className="testimonials-hero__breadcrumbs-list">
            <li>
              <Link to={getLocalizedPath('/')} className="testimonials-hero__breadcrumb-link">
                {t('nav.home', { ns: 'common' })}
              </Link>
            </li>
            <li aria-hidden="true" className="testimonials-hero__breadcrumb-separator">
              <ChevronRight size={14} />
            </li>
            <li aria-current="page" className="testimonials-hero__breadcrumb-current">
              {t('nav.testimonials', { ns: 'common' })}
            </li>
          </ol>
        </nav>

        {/* Decorative Pill */}
        <div className="testimonials-hero__badge-wrap">
          <span className="testimonials-hero__eyebrow">
            <MessageSquareQuote size={14} aria-hidden="true" />
            <span>{t('hero.eyebrow')}</span>
          </span>
        </div>

        {/* Main H1 Title */}
        <h1 className="testimonials-hero__title">
          {t('hero.title')}
        </h1>

        {/* Lead Subtitle */}
        <p className="testimonials-hero__subtitle">
          {t('hero.description')}
        </p>
      </Container>
    </section>
  );
}

