import { useTranslation } from 'react-i18next';
import Rhombus from './Rhombus';
import { CONTACT_INFO } from '../../data/contactInfo';
import './BrandComponents.css';

/**
 * CierreMarca - Brand closing footer strip.
 * Light variant: lino top line, multilingual tagline left, rhombus + INDIARA right.
 * Dark variant: dark logo left, WhatsApp / contact right in oro-claro.
 */
export default function CierreMarca({
  variant = 'light',
  tagline,
  contactText,
  className = '',
}) {
  const { t } = useTranslation('common');
  const isDark = variant === 'dark';
  const resolvedTagline = tagline || t('brand.multiLanguageTours');
  const resolvedContact = contactText || CONTACT_INFO.phoneDisplay;

  if (isDark) {
    return (
      <div className={`cierre-marca cierre-marca--dark ${className}`.trim()}>
        <div className="cierre-marca__left">
          <img
            src="/images/indiara-tours-logo.png"
            alt={t('nav.logo_alt', CONTACT_INFO.brandName)}
            className="cierre-marca__logo"
          />
          <span>{CONTACT_INFO.brandName}</span>
        </div>
        <div className="cierre-marca__right">
          <span>{resolvedContact}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`cierre-marca ${className}`.trim()}>
      <span className="cierre-marca__left">{resolvedTagline}</span>
      <span className="cierre-marca__right">
        <Rhombus size={11} />
        <span>INDIARA</span>
      </span>
    </div>
  );
}
