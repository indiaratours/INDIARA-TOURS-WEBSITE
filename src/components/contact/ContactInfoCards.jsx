import { useTranslation } from 'react-i18next';
import { Mail, MessageCircle, Phone, Clock, MapPin, ExternalLink } from 'lucide-react';
import { CONTACT_INFO, buildWhatsAppUrl } from '../../data/contactInfo';
import SocialLinks from '../ui/SocialLinks';

/**
 * ContactInfoCards - Direct communication channels and presence info
 * Powered by centralized CONTACT_INFO and src/locales/{lang}/contact.json.
 */
export default function ContactInfoCards() {
  const { t } = useTranslation(['contact', 'common']);
  const prefilled = t('whatsapp.prefilled_message', { ns: 'common', defaultValue: CONTACT_INFO.whatsapp.defaultMessage });
  const phones = CONTACT_INFO.phones || [];

  return (
    <div className="contact-info-section">
      <div className="contact-info-grid">
        {/* Card 1: Email */}
        <div className="contact-info-card">
          <div className="contact-info-card__icon-wrap">
            <Mail size={24} className="text-accent" aria-hidden="true" />
          </div>
          <div className="contact-info-card__content">
            <span className="contact-info-card__label">{t('info_cards.email_label')}</span>
            <h3 className="contact-info-card__title">{t('info_cards.email_title')}</h3>
            <p className="contact-info-card__desc">
              {t('info_cards.email_desc')}
            </p>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="contact-info-card__link"
              aria-label={t('info_cards.email_aria', { email: CONTACT_INFO.email })}
            >
              <span>{CONTACT_INFO.email}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Card 2: WhatsApp & Teléfono */}
        <div className="contact-info-card">
          <div className="contact-info-card__icon-wrap">
            <MessageCircle size={24} className="text-accent" aria-hidden="true" />
          </div>
          <div className="contact-info-card__content">
            <span className="contact-info-card__label">{t('info_cards.whatsapp_label')}</span>
            <h3 className="contact-info-card__title">{t('info_cards.whatsapp_title')}</h3>
            <p className="contact-info-card__desc">
              {t('info_cards.whatsapp_desc')}
            </p>
            <div className="contact-info-card__links-stack">
              {phones.map((phoneItem) => (
                <div key={phoneItem.id} className="contact-info-card__phone-row">
                  {phoneItem.supportsWhatsApp && (
                    <a
                      href={buildWhatsAppUrl(prefilled, phoneItem.whatsappNumber || phoneItem.callable)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-info-card__link contact-info-card__link--whatsapp"
                      aria-label={t('info_cards.whatsapp_aria')}
                    >
                      <span>{phoneItem.display}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                  {phoneItem.supportsCall && (
                    <a
                      href={`tel:${phoneItem.callable}`}
                      className="contact-info-card__link"
                      aria-label={`${phoneItem.display}`}
                    >
                      <Phone size={14} aria-hidden="true" />
                      <span>{phoneItem.display}</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Card 3: Horarios */}
        <div className="contact-info-card">
          <div className="contact-info-card__icon-wrap">
            <Clock size={24} className="text-accent" aria-hidden="true" />
          </div>
          <div className="contact-info-card__content">
            <span className="contact-info-card__label">{t('info_cards.hours_label')}</span>
            <h3 className="contact-info-card__title">{t('info_cards.hours_title')}</h3>
            <p className="contact-info-card__desc">
              {t('info_cards.hours_desc')}
            </p>
            <div className="contact-info-card__badge">
              <span>{t('info_cards.hours_badge')}</span>
            </div>
          </div>
        </div>

        {/* Card 4: Presencia Regional */}
        <div className="contact-info-card">
          <div className="contact-info-card__icon-wrap">
            <MapPin size={24} className="text-accent" aria-hidden="true" />
          </div>
          <div className="contact-info-card__content">
            <span className="contact-info-card__label">{t('info_cards.presence_label')}</span>
            <h3 className="contact-info-card__title">{t('info_cards.presence_title')}</h3>
            <p className="contact-info-card__desc">
              {t('info_cards.presence_desc')}
            </p>
            <div className="contact-info-card__meta">
              <span>{CONTACT_INFO.location.fullAddress}</span>
            </div>
          </div>
        </div>
      </div>

      <SocialLinks className="contact-info-socials" showLabel />
    </div>
  );
}
