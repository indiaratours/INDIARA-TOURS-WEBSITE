import { Link } from 'react-router-dom';
import { Sparkles, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import Container from '../ui/Container';
import { IMAGE_ASSETS } from '../../data/images/imageAssets';

/**
 * AboutHero - Cinematic Header for About Us Page
 * Features breadcrumbs, verified backdrop, and mission statement.
 * Powered completely by src/locales/{lang}/about.json.
 */
export default function AboutHero() {
  const { t } = useTranslation(['about', 'common']);
  const { getLocalizedPath } = useLanguage();
  const heroImage = IMAGE_ASSETS.hero.about;

  return (
    <section className="about-hero" aria-label={t('hero.aria_label', { defaultValue: 'Introducción a India con Sky' })}>
      <div className="about-hero__backdrop" aria-hidden="true">
        {heroImage?.src && (
          <img
            src={heroImage.src}
            alt={t('hero.image_alt', { defaultValue: heroImage.alt })}
            className="about-hero__bg-image"
            loading="eager"
            decoding="async"
          />
        )}
        <div className="about-hero__gradient-overlay" />
        <div className="about-hero__glow" />
      </div>

      <Container size="xl" className="about-hero__container">
        {/* Breadcrumb Navigation */}
        <nav aria-label={t('hero.breadcrumbs_aria', { defaultValue: 'Miga de pan' })} className="about-hero__breadcrumbs">
          <ol className="about-hero__breadcrumbs-list">
            <li>
              <Link to={getLocalizedPath('/')} className="about-hero__breadcrumb-link">
                {t('nav.home', { ns: 'common' })}
              </Link>
            </li>
            <li aria-hidden="true" className="about-hero__breadcrumb-separator">
              <ChevronRight size={14} />
            </li>
            <li aria-current="page" className="about-hero__breadcrumb-current">
              {t('nav.about', { ns: 'common' })}
            </li>
          </ol>
        </nav>

        {/* Decorative Eyebrow Badge */}
        <div className="about-hero__badge-wrap">
          <span className="about-hero__eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            <span>{t('hero.eyebrow')}</span>
          </span>
        </div>

        {/* Main H1 Title */}
        <h1 className="about-hero__title">
          {t('hero.title')}
        </h1>

        {/* Lead Subtitle */}
        <p className="about-hero__subtitle">
          {t('hero.description')}
        </p>
      </Container>
    </section>
  );
}
