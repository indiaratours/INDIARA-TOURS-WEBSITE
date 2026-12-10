import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MessageSquareQuote, Compass, Mail } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

/**
 * TestimonialsEmptyState
 * Honest, transparent empty state shown when genuine reviews are pending.
 * Adheres strictly to the project's zero-fabrication principle.
 * Powered completely by src/locales/{lang}/testimonials.json.
 */
export const TestimonialsEmptyState = () => {
  const { t } = useTranslation('testimonials');
  const { getLocalizedPath } = useLanguage();

  return (
    <div className="testimonials-empty-state" data-testid="testimonials-empty-state">
      <div className="testimonials-empty-state__icon-wrapper">
        <MessageSquareQuote size={40} className="testimonials-empty-state__main-icon" aria-hidden="true" />
      </div>

      <span className="testimonials-empty-state__eyebrow">{t('ui.empty_eyebrow')}</span>
      <h2 className="testimonials-empty-state__title">
        {t('ui.empty_title')}
      </h2>

      <p className="testimonials-empty-state__description">
        {t('ui.empty_desc')}
      </p>

      <div className="testimonials-empty-state__actions">
        <Link to={getLocalizedPath('/packages')} className="btn btn-primary btn-md">
          <Compass size={16} aria-hidden="true" />
          <span>{t('ui.empty_btn')}</span>
        </Link>
        <Link to={getLocalizedPath('/contact')} className="btn btn-secondary btn-md">
          <Mail size={16} aria-hidden="true" />
          <span>{t('ui.empty_btn_contact')}</span>
        </Link>
      </div>
    </div>
  );
};

export default TestimonialsEmptyState;
