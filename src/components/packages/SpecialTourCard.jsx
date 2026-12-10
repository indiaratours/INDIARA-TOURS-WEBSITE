import { MessageSquare, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import { CONTACT_INFO, buildWhatsAppUrl } from '../../data/contactInfo';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import './SpecialTourCard.css';

function WhatsAppIcon({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.979-.276-.1-.476-.15-.676.15-.2.301-.776.979-.952 1.179-.175.201-.351.226-.652.075-.301-.15-1.27-.468-2.42-1.493-.895-.798-1.5-1.783-1.676-2.083-.175-.3-.019-.462.132-.612.136-.135.301-.35.451-.525.15-.175.2-.3.301-.5.1-.2.05-.375-.025-.525-.075-.15-.676-1.63-.927-2.23-.244-.585-.492-.505-.676-.514-.175-.009-.376-.01-.577-.01-.2 0-.526.075-.802.375-.276.301-1.053 1.028-1.053 2.507 0 1.479 1.078 2.906 1.229 3.107.15.2 2.122 3.24 5.141 4.543.718.31 1.279.495 1.716.634.721.229 1.377.197 1.896.12.577-.087 1.78-.727 2.03-1.429.251-.702.251-1.303.176-1.429-.076-.125-.276-.225-.577-.375z" />
      <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.98-1.406C8.423 21.494 10.155 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.167c-1.64 0-3.172-.48-4.468-1.308l-.32-.204-2.96.836.84-2.888-.223-.339A8.136 8.136 0 0 1 3.833 12c0-4.503 3.664-8.167 8.167-8.167 4.503 0 8.167 3.664 8.167 8.167 0 4.503-3.664 8.167-8.167 8.167z" />
    </svg>
  );
}

/**
 * Packages Listing Page - Special Tour Card Component
 * Dedicated presentation for bespoke/cultural experiences (Holi, Wedding, Custom).
 * Contains exactly two action buttons (WhatsApp & Contact) and no itinerary page links.
 */
export default function SpecialTourCard({ tour }) {
  const { t } = useTranslation('packages');
  const { getLocalizedPath } = useLanguage();

  const whatsappUrl = buildWhatsAppUrl(tour.whatsapp_message || CONTACT_INFO.whatsapp?.defaultMessage || '');
  const contactHref = getLocalizedPath('/contact');

  return (
    <Card variant="default" padding="none" className="special-tour-card">
      {/* Photography & Badges Header */}
      <div className="special-tour-card__media">
        {tour.image?.src && (
          <img
            src={tour.image.src}
            alt={tour.image.alt || tour.title}
            className="special-tour-card__img"
            loading="lazy"
            decoding="async"
          />
        )}
        <div className="special-tour-card__gradient-overlay" />

        <div className="special-tour-card__badges">
          <Badge variant="accent" size="sm">
            {t('filters.special-tours', { defaultValue: 'Viajes Especiales' })}
          </Badge>
          {tour.badge && (
            <span className="special-tour-card__custom-badge">
              <Sparkles size={11} aria-hidden="true" />
              <span>{tour.badge}</span>
            </span>
          )}
        </div>
      </div>

      {/* Body Content */}
      <div className="special-tour-card__body">
        <h3 className="special-tour-card__title">{tour.title}</h3>

        {tour.tagline && (
          <p className="special-tour-card__tagline">{tour.tagline}</p>
        )}

        <p className="special-tour-card__description">{tour.description}</p>

        {Array.isArray(tour.highlights) && tour.highlights.length > 0 && (
          <ul className="special-tour-card__highlights" aria-label={tour.title}>
            {tour.highlights.map((highlight, idx) => (
              <li key={idx} className="special-tour-card__highlight-item">
                <span className="special-tour-card__highlight-dot" aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Dual Actions Footer */}
        <div className="special-tour-card__footer">
          <div className="special-tour-card__actions">
            <Button
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="sm"
              leftIcon={<WhatsAppIcon size={16} />}
              className="special-tour-card__btn--whatsapp"
              aria-label={`${tour.buttons?.whatsapp || 'Consultar por WhatsApp'}: ${tour.title}`}
            >
              {tour.buttons?.whatsapp || 'Consultar por WhatsApp'}
            </Button>

            <Button
              to={contactHref}
              variant="outline"
              size="sm"
              leftIcon={<MessageSquare size={14} />}
              className="special-tour-card__btn--contact"
            >
              {tour.buttons?.contact || 'Personalizar Viaje'}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
