import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/**
 * Individual Tour Detail - Inclusions Component
 * Displays the verified list of included services and amenities.
 */
export default function TourInclusions({ inclusions = [] }) {
  const { t } = useTranslation('tours');

  if (!Array.isArray(inclusions) || inclusions.length === 0) return null;

  return (
    <div className="tour-inclusions-card">
      <div className="tour-inclusions-card__header">
        <span className="tour-inclusions-card__badge tour-inclusions-card__badge--included">
          {t('ui.inclusions_title')}
        </span>
        <h3 className="tour-inclusions-card__title">{t('ui.inclusions_heading', { defaultValue: 'Qué incluye este viaje' })}</h3>
      </div>

      <ul className="tour-inclusions-card__list">
        {inclusions.map((item, index) => (
          <li key={index} className="tour-inclusions-card__item">
            <span className="tour-inclusions-card__icon tour-inclusions-card__icon--check" aria-hidden="true">
              <Check size={16} />
            </span>
            <span className="tour-inclusions-card__text">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

