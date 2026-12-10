import { CheckCircle2, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';

/**
 * Individual Tour Detail - Highlights Section
 * Visual grid of milestone experiences and signature cultural moments.
 */
export default function TourHighlights({ highlights = [] }) {
  const { t } = useTranslation('tours');

  if (!Array.isArray(highlights) || highlights.length === 0) return null;

  return (
    <section className="tour-highlights" aria-labelledby="tour-highlights-heading">
      <Container size="xl">
        <div className="tour-highlights__header">
          <div className="tour-highlights__pill">
            <Star size={13} className="text-accent" aria-hidden="true" />
            <span>{t('ui.highlights_pill', { defaultValue: 'MOMENTOS INOLVIDABLES' })}</span>
          </div>
          <h2 id="tour-highlights-heading" className="tour-highlights__title">
            {t('ui.highlights_title')}
          </h2>
          <p className="tour-highlights__subtitle">
            {t('ui.highlights_subtitle', { defaultValue: 'Hitos y vivencias exclusivas seleccionadas para este recorrido privado.' })}
          </p>
        </div>

        <div className="tour-highlights__grid">
          {highlights.map((item, index) => (
            <div key={index} className="tour-highlights__card">
              <div className="tour-highlights__icon-box" aria-hidden="true">
                <CheckCircle2 size={18} className="text-accent" />
              </div>
              <p className="tour-highlights__text">{item}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

