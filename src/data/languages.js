/**
 * India con Sky - Centralized Language Configuration
 * Phase 03: Multi-language selection & preference infrastructure
 * Actual translations will be integrated in Phase 14.
 */

export const DEFAULT_LANGUAGE = "es";
export const STORAGE_KEY = "india_con_sky_lang";

export const LANGUAGES = [
  {
    code: "es",
    name: "Español",
    nativeName: "Español",
    flag: "🇪🇸",
    isDefault: true,
  },
  {
    code: "en",
    name: "English",
    nativeName: "English",
    flag: "🇬🇧",
    isDefault: false,
  },
  {
    code: "fr",
    name: "Français",
    nativeName: "Français",
    flag: "🇫🇷",
    isDefault: false,
  },
  {
    code: "de",
    name: "Deutsch",
    nativeName: "Deutsch",
    flag: "🇩🇪",
    isDefault: false,
  },
];

export const isValidLanguageCode = (code) => {
  if (!code || typeof code !== "string") return false;
  return LANGUAGES.some(
    (lang) => lang.code.toLowerCase() === code.toLowerCase(),
  );
};

export const getLanguageByCode = (code) => {
  const match = LANGUAGES.find(
    (lang) => lang.code.toLowerCase() === (code || "").toLowerCase(),
  );
  return match || LANGUAGES[0];
};
