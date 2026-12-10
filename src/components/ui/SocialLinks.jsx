import { useTranslation } from 'react-i18next';
import { CONTACT_INFO } from '../../data/contactInfo';
import './SocialLinks.css';

function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function GoogleBusinessIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9l1.5-5h15L21 9" />
      <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
      <path d="M5 12v8h14v-8" />
      <path d="M9 20v-5h6v5" />
    </svg>
  );
}

function TripadvisorIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="7.5" cy="14" r="3.5" />
      <circle cx="16.5" cy="14" r="3.5" />
      <circle cx="7.5" cy="14" r="1" fill="currentColor" />
      <circle cx="16.5" cy="14" r="1" fill="currentColor" />
      <path d="M12 16l-1.3 2 1.3 1.5L13.3 18z" />
      <path d="M4 9.5c2.3-1.6 5.1-2.5 8-2.5s5.7.9 8 2.5" />
      <path d="M9 7h6" />
    </svg>
  );
}

const ICON_MAP = {
  instagram: InstagramIcon,
  'google-business': GoogleBusinessIcon,
  tripadvisor: TripadvisorIcon,
};

/**
 * SocialLinks - Renders social profile icons configured in CONTACT_INFO.socials.
 * Renders nothing if no social URLs are configured.
 */
export default function SocialLinks({ className = '', showLabel = false }) {
  const { t } = useTranslation('common');

  const activeSocials = (CONTACT_INFO.socials || []).filter(
    (item) => typeof item.url === 'string' && item.url.trim().length > 0 && ICON_MAP[item.id]
  );

  if (activeSocials.length === 0) {
    return null;
  }

  return (
    <div className={`social-links ${className}`.trim()}>
      {showLabel && (
        <span className="social-links__label">
          {t('socials.follow_us', { defaultValue: 'Síguenos' })}
        </span>
      )}
      <div className="social-links__list">
        {activeSocials.map((item) => {
          const IconComponent = ICON_MAP[item.id];
          return (
            <a
              key={item.id}
              href={item.url.trim()}
              target="_blank"
              rel="noopener noreferrer"
              className="social-links__item"
              aria-label={`${CONTACT_INFO.brandName} — ${item.name}`}
              title={item.name}
            >
              <IconComponent size={18} />
            </a>
          );
        })}
      </div>
    </div>
  );
}
