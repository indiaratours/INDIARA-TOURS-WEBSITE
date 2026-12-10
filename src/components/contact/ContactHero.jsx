import { Link } from 'react-router-dom';
import { MessageSquare, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import Container from '../ui/Container';
import { IMAGE_ASSETS } from '../../data/images/imageAssets';

/**
 * ContactHero - Cinematic Header for Contact Page
 */
export default function ContactHero() {
  const { t } = useTranslation(['contact', 'common']);
  const { getLocalizedPath } = useLanguage();
  const heroImage = IMAGE_ASSETS.hero.contact;

  return (
    <section className="contact-hero" aria-label="Introducción a la sección de contacto">
      <div className="contact-hero__backdrop" aria-hidden="true">
        {heroImage?.src && (
          <img
            src={heroImage.src}
            alt={heroImage.alt}
            className="contact-hero__bg-image"
            loading="eager"
            decoding="async"
          />
        )}
        <div className="contact-hero__gradient-overlay" />
        <div className="contact-hero__glow" />
      </div>

      <Container size="xl" className="contact-hero__container">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Miga de pan" className="contact-hero__breadcrumbs">
          <ol className="contact-hero__breadcrumbs-list">
            <li>
              <Link to={getLocalizedPath('/')} className="contact-hero__breadcrumb-link">
                {t('nav.home', { ns: 'common' })}
              </Link>
            </li>
            <li aria-hidden="true" className="contact-hero__breadcrumb-separator">
              <ChevronRight size={14} />
            </li>
            <li aria-current="page" className="contact-hero__breadcrumb-current">
              {t('nav.contact', { ns: 'common' })}
            </li>
          </ol>
        </nav>

        {/* Decorative Badge */}
        <div className="contact-hero__badge-wrap">
          <span className="contact-hero__eyebrow">
            <MessageSquare size={14} aria-hidden="true" />
            <span>{t('hero.eyebrow')}</span>
          </span>
        </div>

        {/* H1 Main Title */}
        <h1 className="contact-hero__title">
          {t('hero.title')}
        </h1>

        {/* Subtitle */}
        <p className="contact-hero__subtitle">
          {t('hero.description')}
        </p>
      </Container>
    </section>
  );
}

