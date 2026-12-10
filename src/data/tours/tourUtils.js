import esTours from '../../locales/es/tours.json';
import enTours from '../../locales/en/tours.json';
import deTours from '../../locales/de/tours.json';
import frTours from '../../locales/fr/tours.json';

/**
 * India con Sky - Tour Data Utility Functions
 * Centralized helpers retrieving tours exclusively from src/locales/{lang}/tours.json.
 */

const TOURS_CATALOGS = {
  es: Object.values(esTours.items || {}),
  en: Object.values(enTours.items || {}),
  de: Object.values(deTours.items || {}),
  fr: Object.values(frTours.items || {})
};

const getToursForLang = (lang = 'es') => {
  const normLang = typeof lang === 'string' ? lang.toLowerCase() : 'es';
  return TOURS_CATALOGS[normLang] || TOURS_CATALOGS.es;
};

/**
 * Returns all raw tours in the catalog for the given language.
 */
export const getAllTours = (lang = 'es') => {
  return getToursForLang(lang);
};

/**
 * Returns all publicly visible tours (status === 'published').
 */
export const getPublishedTours = (lang = 'es') => {
  return getToursForLang(lang).filter((tour) => tour.status === 'published');
};

/**
 * Safely looks up a published tour by its URL slug.
 */
export const getTourBySlug = (slug, lang = 'es') => {
  if (!slug || typeof slug !== 'string') return null;
  const normalizedSlug = slug.trim().toLowerCase();
  const match = getToursForLang(lang).find(
    (tour) => tour.slug.toLowerCase() === normalizedSlug && tour.status === 'published'
  );
  return match || null;
};

/**
 * Retrieves featured tours for homepage and highlights.
 */
export const getFeaturedTours = (limit = 3, lang = 'es') => {
  const published = getPublishedTours(lang);
  const featured = published.filter((tour) => tour.featured);
  return featured.slice(0, limit);
};

/**
 * Retrieves tours belonging to a specific category ID.
 */
export const getToursByCategory = (categoryId, lang = 'es') => {
  if (!categoryId || categoryId === 'all') return getPublishedTours(lang);
  const normalized = categoryId.trim().toLowerCase();
  return getPublishedTours(lang).filter((tour) => {
    const tourCats = Array.isArray(tour.categories)
      ? tour.categories.map((c) => c.toLowerCase())
      : [tour.category?.toLowerCase()].filter(Boolean);
    return tourCats.includes(normalized);
  });
};

/**
 * Retrieves tours matching a destination identifier or city name.
 */
export const getToursByDestination = (destinationIdentifier, lang = 'es') => {
  if (!destinationIdentifier) return [];
  const normalized = destinationIdentifier.trim().toLowerCase();
  return getPublishedTours(lang).filter((tour) => {
    const inDestination = tour.destination && tour.destination.toLowerCase().includes(normalized);
    const inCities = Array.isArray(tour.cities) && tour.cities.some((c) => c.toLowerCase() === normalized);
    const inRegion = tour.region && tour.region.toLowerCase().includes(normalized);
    return inDestination || inCities || inRegion;
  });
};

/**
 * Retrieves tours by specific travel style keyword.
 */
export const getToursByStyle = (style, lang = 'es') => {
  if (!style) return [];
  const normalized = style.trim().toLowerCase();
  return getPublishedTours(lang).filter(
    (tour) => Array.isArray(tour.travelStyle) && tour.travelStyle.some((s) => s.toLowerCase() === normalized)
  );
};

/**
 * Retrieves all unique travel styles present across published tours.
 */
export const getAllTravelStyles = (lang = 'es') => {
  const published = getPublishedTours(lang);
  const stylesSet = new Set();
  published.forEach((tour) => {
    if (Array.isArray(tour.travelStyle)) {
      tour.travelStyle.forEach((s) => stylesSet.add(s));
    } else if (typeof tour.travelStyle === 'string') {
      stylesSet.add(tour.travelStyle);
    }
  });
  return Array.from(stylesSet);
};

/**
 * Recommends related tours in the same category or region, excluding the current tour.
 */
export const getRelatedTours = (currentSlug, limit = 2, lang = 'es') => {
  if (!currentSlug) return [];
  const currentTour = getTourBySlug(currentSlug, lang);
  if (!currentTour) return [];

  const candidates = getPublishedTours(lang).filter(
    (tour) => tour.slug.toLowerCase() !== currentSlug.toLowerCase()
  );

  // Prioritize same category first
  const sameCategory = candidates.filter((tour) => tour.category === currentTour.category);
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  // Fallback to remaining candidates
  const remaining = candidates.filter((tour) => tour.category !== currentTour.category);
  return [...sameCategory, ...remaining].slice(0, limit);
};
