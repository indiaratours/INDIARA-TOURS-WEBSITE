import { useTranslation } from 'react-i18next';
import { CONTACT_INFO, buildWhatsAppUrl } from '../../data/contactInfo';
import './WhatsAppButton.css';

/**
 * Reusable WhatsAppButton Component
 * Floating contact trigger fixed to bottom-right with tooltip and accessible label.
 * Powered completely by src/locales/{lang}/common.json.
 */
export default function WhatsAppButton() {
  const { t } = useTranslation('common');
  const prefilled = t('whatsapp.prefilled_message', { defaultValue: CONTACT_INFO.whatsapp?.defaultMessage || `Hola ${CONTACT_INFO.brandName}` });
  const whatsappUrl = buildWhatsAppUrl(prefilled);

  return (
    <aside className="whatsapp-float" aria-label={t('whatsapp.container_aria', 'Contacto directo por WhatsApp')}>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float__btn"
        aria-label={t('whatsapp.aria_label', `Hablar por WhatsApp con ${CONTACT_INFO.brandName} (Abre en nueva pestaña)`)}
      >
        <span className="whatsapp-float__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.87 9.87 0 0012.04 2zm0 1.67c2.21 0 4.27.86 5.83 2.42 1.55 1.56 2.41 3.63 2.41 5.83 0 4.54-3.7 8.24-8.24 8.24-1.38 0-2.74-.35-3.95-1.02l-.35-.2-3.12.82.83-3.05-.22-.35A8.2 8.2 0 014.1 11.91c0-4.54 3.7-8.24 8.24-8.24zm4.92 10.66c-.27-.13-1.59-.78-1.84-.87-.24-.09-.42-.14-.59.13-.18.27-.69.87-.85 1.05-.15.18-.31.2-.58.07-.27-.14-1.13-.42-2.16-1.34-.8-.72-1.34-1.61-1.5-1.88-.16-.27-.02-.41.12-.55.12-.12.27-.32.41-.48.13-.17.18-.28.27-.47.09-.18.04-.33-.02-.46-.07-.13-.6-1.43-.82-1.96-.22-.52-.43-.45-.59-.46h-.51c-.17 0-.45.07-.69.33-.24.26-.91.89-.91 2.18s.94 2.53 1.07 2.71c.13.17 1.85 2.82 4.49 3.96.63.27 1.12.43 1.5.55.63.2 1.2.17 1.66.1.51-.08 1.57-.64 1.79-1.27.22-.63.22-1.17.16-1.28-.07-.11-.24-.18-.51-.31z" />
          </svg>
        </span>
        <span className="whatsapp-float__tooltip" role="tooltip">
          {t('whatsapp.tooltip', '¿Dudas sobre tu viaje? Escríbenos por WhatsApp')}
        </span>
      </a>
    </aside>
  );
}
