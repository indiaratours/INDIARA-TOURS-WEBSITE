import { useTranslation } from 'react-i18next';
import { Target, Eye, Sparkles } from 'lucide-react';
import Container from '../ui/Container';

/**
 * AboutMissionVision - Mission & Vision Section
 * Twin cards showcasing the company's clear strategic and cultural direction.
 * Powered completely by src/locales/{lang}/about.json.
 */
export default function AboutMissionVision() {
  const { t } = useTranslation('about');

  return (
    <section className="about-mv" aria-labelledby="about-mv-title">
      <Container size="xl" className="about-mv__container">
        <div className="about-mv__header">
          <span className="about-section-eyebrow">{t('mv.eyebrow')}</span>
          <h2 id="about-mv-title" className="about-mv__heading">
            {t('mv.title')}
          </h2>
          <p className="about-mv__subheading">
            {t('mv.subtitle')}
          </p>
        </div>

        <div className="about-mv__grid">
          {/* Mission Card */}
          <div className="about-mv__card about-mv__card--mission">
            <div className="about-mv__card-icon-wrap">
              <Target size={28} className="text-accent" aria-hidden="true" />
            </div>
            <div className="about-mv__card-badge">{t('mv.mission_badge')}</div>
            <h3 className="about-mv__card-title">{t('mv.mission_title')}</h3>
            <p className="about-mv__card-text">
              {t('mv.mission_text')}
            </p>
            <ul className="about-mv__card-list">
              <li>
                <Sparkles size={14} className="text-accent" aria-hidden="true" />
                <span>{t('mv.mission_point1')}</span>
              </li>
              <li>
                <Sparkles size={14} className="text-accent" aria-hidden="true" />
                <span>{t('mv.mission_point2')}</span>
              </li>
              <li>
                <Sparkles size={14} className="text-accent" aria-hidden="true" />
                <span>{t('mv.mission_point3')}</span>
              </li>
            </ul>
          </div>

          {/* Vision Card */}
          <div className="about-mv__card about-mv__card--vision">
            <div className="about-mv__card-icon-wrap">
              <Eye size={28} className="text-accent" aria-hidden="true" />
            </div>
            <div className="about-mv__card-badge">{t('mv.vision_badge')}</div>
            <h3 className="about-mv__card-title">{t('mv.vision_title')}</h3>
            <p className="about-mv__card-text">
              {t('mv.vision_text')}
            </p>
            <ul className="about-mv__card-list">
              <li>
                <Sparkles size={14} className="text-accent" aria-hidden="true" />
                <span>{t('mv.vision_point1')}</span>
              </li>
              <li>
                <Sparkles size={14} className="text-accent" aria-hidden="true" />
                <span>{t('mv.vision_point2')}</span>
              </li>
              <li>
                <Sparkles size={14} className="text-accent" aria-hidden="true" />
                <span>{t('mv.vision_point3')}</span>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
