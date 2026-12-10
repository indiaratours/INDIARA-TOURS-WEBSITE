import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from '../i18n';

/**
 * Extracts language code from the current URL pathname.
 * E.g.:
 *   "/en/packages" -> "en"
 *   "/de" -> "de"
 *   "/packages" -> "es"
 */
export const getLanguageFromPath = (pathname = '/') => {
  if (!pathname || typeof pathname !== 'string') return DEFAULT_LANGUAGE;
  const segments = pathname.split('/').filter(Boolean);
  const first = segments[0]?.toLowerCase();
  if (first && SUPPORTED_LANGUAGES.includes(first) && first !== DEFAULT_LANGUAGE) {
    return first;
  }
  return DEFAULT_LANGUAGE;
};

/**
 * Strips the language prefix from a pathname, returning the canonical base path.
 * E.g.:
 *   "/en/packages/tour-1" -> "/packages/tour-1"
 *   "/en" -> "/"
 *   "/packages" -> "/packages"
 *   "/" -> "/"
 */
export const stripLanguageFromPath = (pathname = '/') => {
  if (!pathname || typeof pathname !== 'string') return '/';
  const cleanPath = pathname.split('?')[0].split('#')[0];
  const segments = cleanPath.split('/').filter(Boolean);
  const first = segments[0]?.toLowerCase();

  if (first && SUPPORTED_LANGUAGES.includes(first)) {
    const remaining = segments.slice(1);
    return remaining.length > 0 ? `/${remaining.join('/')}` : '/';
  }

  return cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
};

/**
 * Generates a localized route path preserving query parameters and hash.
 * E.g.:
 *   createLocalizedPath('/packages', 'es') -> '/packages'
 *   createLocalizedPath('/packages', 'en') -> '/en/packages'
 *   createLocalizedPath('/', 'fr') -> '/fr'
 *   createLocalizedPath('/', 'es') -> '/'
 */
export const createLocalizedPath = (rawPath = '/', targetLang = DEFAULT_LANGUAGE) => {
  const [pathOnly, searchAndHash = ''] = (rawPath || '/').split(/(?=[?#])/);
  const basePath = stripLanguageFromPath(pathOnly);
  const lang = (targetLang || DEFAULT_LANGUAGE).toLowerCase();

  let localized;
  if (lang === DEFAULT_LANGUAGE) {
    localized = basePath;
  } else {
    localized = basePath === '/' ? `/${lang}` : `/${lang}${basePath}`;
  }

  return `${localized}${searchAndHash}`;
};
