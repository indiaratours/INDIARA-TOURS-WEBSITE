import { useEffect, useCallback, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LanguageContext } from './languageContextInstance';
import {
  LANGUAGES,
  DEFAULT_LANGUAGE,
  STORAGE_KEY,
  isValidLanguageCode,
  getLanguageByCode
} from '../data/languages';
import { isLanguageTranslated, AVAILABLE_TRANSLATIONS } from '../i18n';
import {
  getLanguageFromPath,
  stripLanguageFromPath,
  createLocalizedPath
} from '../utils/localizedRoutes';

/**
 * Centralized LanguageProvider Component
 * Integrates react-i18next with localized URL routing (/en, /de, /fr, and / for es).
 *
 * Rules:
 * - URL path is the single source of truth for language when an explicit prefix is visited.
 * - Missing translations (en/de/fr) fallback gracefully to Spanish without creating fake content.
 * - Switching language updates both i18next and the browser URL without full reload.
 */
export function LanguageProvider({ children }) {
  const { i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  // 1. Detect language from current route
  const currentLanguage = useMemo(() => {
    return getLanguageFromPath(location.pathname);
  }, [location.pathname]);

  // 2. Synchronize i18next and document HTML lang whenever route language changes
  useEffect(() => {
    if (i18n.language !== currentLanguage) {
      i18n.changeLanguage(currentLanguage);
    }

    if (typeof document !== 'undefined') {
      document.documentElement.lang = currentLanguage;
    }
  }, [currentLanguage, i18n]);

  // 3. Language switcher handler
  const changeLanguage = useCallback((newCode) => {
    if (!isValidLanguageCode(newCode)) {
      console.warn(`[LanguageProvider] Unsupported language code: "${newCode}".`);
      return;
    }

    const normalizedCode = newCode.toLowerCase();

    if (normalizedCode === currentLanguage) {
      return;
    }

    // Persist user preference
    try {
      localStorage.setItem(STORAGE_KEY, normalizedCode);
    } catch {
      // Storage unavailable fallback
    }

    // Update i18next engine
    i18n.changeLanguage(normalizedCode);

    if (typeof document !== 'undefined') {
      document.documentElement.lang = normalizedCode;
    }

    // Compute localized destination path preserving path and query string
    const targetPath = createLocalizedPath(
      location.pathname + location.search + location.hash,
      normalizedCode
    );

    navigate(targetPath, { replace: false });
  }, [currentLanguage, i18n, location.pathname, location.search, location.hash, navigate]);

  const currentLanguageDetails = useMemo(() => {
    return getLanguageByCode(currentLanguage);
  }, [currentLanguage]);

  const isCurrentLanguageTranslated = useMemo(() => {
    return isLanguageTranslated(currentLanguage);
  }, [currentLanguage]);

  const value = useMemo(() => ({
    currentLanguage,
    currentLanguageDetails,
    languages: LANGUAGES,
    availableTranslations: AVAILABLE_TRANSLATIONS,
    isTranslated: isCurrentLanguageTranslated,
    changeLanguage,
    defaultLanguage: DEFAULT_LANGUAGE,
    createLocalizedPath: (path) => createLocalizedPath(path, currentLanguage),
    getLocalizedPath: (path) => createLocalizedPath(path, currentLanguage),
    getSpanishEquivalentPath: () => stripLanguageFromPath(location.pathname) + location.search + location.hash
  }), [
    currentLanguage,
    currentLanguageDetails,
    isCurrentLanguageTranslated,
    changeLanguage,
    location.pathname,
    location.search,
    location.hash
  ]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
