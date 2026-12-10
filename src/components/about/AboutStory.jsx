import { useTranslation } from 'react-i18next';
import { Compass, ShieldCheck, HeartHandshake } from 'lucide-react';
import Container from '../ui/Container';
import { IMAGE_ASSETS } from '../../data/images/imageAssets';

const ICON_MAP = {
  Compass,
  ShieldCheck,
  HeartHandshake
};

/**
 * AboutStory - Nuestra Historia Section
 * Brand narrative focused on purpose, authenticity and cultural bridge for travelers.
 * Powered completely by src/locales/{lang}/about.json.
 */
export default function AboutStory() {
  const { t } = useTranslation('about');
  const storyImage = IMAGE_ASSETS.editorial.aboutStory;
  const highlights = t('story.highlights', { returnObjects: true }) || [];

  return (
    <section className="about-story" aria-labelledby="about-story-title">
      <Container size="xl" className="about-story__container">
        <div className="about-story__grid">
          {/* Column 1: Narrative Content */}
          <div className="about-story__content">
            <span className="about-section-eyebrow">{t('story.eyebrow')}</span>
            <h2 id="about-story-title" className="about-story__title">
              {t('story.title')}
            </h2>

            <div className="about-story__text">
              <p>{t('story.p1')}</p>
              <p>{t('story.p2')}</p>
              <p>{t('story.p3')}</p>
            </div>

            {/* Feature Highlights Grid */}
            <div className="about-story__highlights">
              {Array.isArray(highlights) && highlights.map((item) => {
                const Icon = ICON_MAP[item.icon] || Compass;
                return (
                  <div key={item.title} className="about-story__highlight-card">
                    <div className="about-story__highlight-icon">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <div className="about-story__highlight-info">
                      <h3 className="about-story__highlight-title">{item.title}</h3>
                      <p className="about-story__highlight-desc">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Column 2: Visual Framing */}
          <div className="about-story__visual">
            <div className="about-story__image-wrapper">
              {storyImage?.src && (
                <img
                  src={storyImage.src}
                  alt={storyImage.alt}
                  className="about-story__img"
                  loading="lazy"
                />
              )}
              <div className="about-story__image-glow" />
              <div className="about-story__card-badge">
                <span className="about-story__card-badge-num">{t('story.badge_num', '100%')}</span>
                <span className="about-story__card-badge-lbl">{t('story.badge_lbl', 'Viajes Privados y Personalizados')}</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
