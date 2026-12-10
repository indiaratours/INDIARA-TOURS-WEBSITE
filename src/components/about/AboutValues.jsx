import { useTranslation } from 'react-i18next';
import {
  Compass,
  HeartHandshake,
  ShieldCheck,
  Car,
  Leaf,
  Sliders
} from 'lucide-react';
import Container from '../ui/Container';

const ICON_MAP = {
  Compass,
  HeartHandshake,
  ShieldCheck,
  Car,
  Leaf,
  Sliders
};

/**
 * AboutValues - Nuestros Valores Section
 * 6 reusable cards displaying the core principles of India con Sky.
 * Powered completely by src/locales/{lang}/about.json.
 */
export default function AboutValues() {
  const { t } = useTranslation('about');
  const values = t('values.items', { returnObjects: true }) || [];

  return (
    <section className="about-values" aria-labelledby="about-values-title">
      <Container size="xl" className="about-values__container">
        <div className="about-values__header">
          <span className="about-section-eyebrow">{t('values.eyebrow')}</span>
          <h2 id="about-values-title" className="about-values__heading">
            {t('values.title')}
          </h2>
          <p className="about-values__subheading">
            {t('values.subheading')}
          </p>
        </div>

        <div className="about-values__grid">
          {Array.isArray(values) && values.map((val) => {
            const Icon = ICON_MAP[val.icon] || Compass;
            return (
              <div key={val.title} className="about-values__card">
                <div className="about-values__icon-box">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <h3 className="about-values__card-title">{val.title}</h3>
                <p className="about-values__card-desc">{val.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
