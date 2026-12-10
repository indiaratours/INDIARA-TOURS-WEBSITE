/**
 * India con Sky - Cookie Consent Utilities & Storage Management
 * Phase 12: GDPR-compliant cookie consent persistence.
 */

export const COOKIE_CONSENT_KEY = 'india_con_sky_cookie_consent';
export const COOKIE_CONSENT_VERSION = '1.0';

/**
 * Retrieve saved user consent from localStorage.
 * Returns null if not yet decided or if schema/version mismatch.
 */
export const getStoredConsent = () => {
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.version === COOKIE_CONSENT_VERSION && typeof parsed.necessary === 'boolean') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
};

/**
 * Save user consent preferences to localStorage.
 */
export const saveConsent = ({ analytics = false, marketing = false } = {}) => {
  try {
    const consentRecord = {
      necessary: true, // Always true for essential site functionality
      analytics: Boolean(analytics),
      marketing: Boolean(marketing),
      timestamp: new Date().toISOString(),
      version: COOKIE_CONSENT_VERSION
    };
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consentRecord));
    window.dispatchEvent(new CustomEvent('cookie-consent-changed', { detail: consentRecord }));
    return consentRecord;
  } catch {
    return null;
  }
};

/**
 * Helper to programmatically open the Cookie Preferences modal from anywhere
 * (e.g., from the Footer link or Cookie Policy page).
 */
export const openCookiePreferences = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-cookie-preferences'));
  }
};
