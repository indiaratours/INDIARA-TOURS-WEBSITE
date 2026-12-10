import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/**
 * Individual Tour Detail - Exclusions Component
 * Displays the transparent list of non-included expenses.
 */
export default function TourExclusions({ exclusions = [] }) {
  const { t } = useTranslation('tours');

  if (!Array.isArray(exclusions) || exclusions.length === 0) return null;

  return (
    <div className="tour-exclusions-card">
      <div className="tour-exclusions-card__header">
        <span className="tour-exclusions-card__badge tour-exclusions-card__badge--excluded">
          {t('ui.exclusions_title')}
        </span>
        <h3 className="tour-exclusions-card__title">{t('ui.exclusions_heading', { defaultValue: 'Qué no incluye este viaje' })}</h3>
      </div>

      <ul className="tour-exclusions-card__list">
        {exclusions.map((item, index) => (
          <li key={index} className="tour-exclusions-card__item">
            <span className="tour-exclusions-card__icon tour-exclusions-card__icon--cross" aria-hidden="true">
              <X size={15} />
            </span>
            <span className="tour-exclusions-card__text">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

