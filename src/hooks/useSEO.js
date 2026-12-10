import { useEffect } from 'react';
import { CONTACT_INFO } from '../data/contactInfo';
import { useLanguage } from './useLanguage';
import { AVAILABLE_TRANSLATIONS, DEFAULT_LANGUAGE } from '../i18n';
import { stripLanguageFromPath, createLocalizedPath } from '../utils/localizedRoutes';

export const SITE_ORIGIN = CONTACT_INFO.domain;
export const DEFAULT_OG_IMAGE =
  'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80';

const LOCALE_MAP = {
  es: 'es_ES',
  en: 'en_US',
  de: 'de_DE',
  fr: 'fr_FR'
};

/**
 * Custom hook for complete Multilingual SEO:
 * - Dynamic Title and Meta Description
 * - Self-referencing Canonical URL for each language
 * - Reciprocal hreflang tags for genuinely available translations and x-default
 * - Localized Open Graph & Twitter Cards
 * - HTML lang attribute synchronization
 * - JSON-LD Structured Data (TravelAgency, TouristTrip, BreadcrumbList)
 * - Safe noindex directive for untranslated language placeholders
 */
export function useSEO({
  title,
  description,
  canonicalPath = '',
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  schema = null
} = {}) {
  const { currentLanguage } = useLanguage();

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const lang = currentLanguage || DEFAULT_LANGUAGE;
    const isTranslated = AVAILABLE_TRANSLATIONS.includes(lang);

    // 1. Synchronize HTML lang attribute
    document.documentElement.lang = lang;

    // 2. Page Title
    if (title) {
      document.title = title;
    }

    // 3. Meta Description
    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        document.head.appendChild(metaDesc);
      }
      metaDesc.content = description;
    }

    // 4. Canonical URL (Self-referencing for each language)
    const basePath = stripLanguageFromPath(canonicalPath || window.location.pathname);
    const localizedPath = createLocalizedPath(basePath, lang);
    const fullCanonical = `${SITE_ORIGIN}${localizedPath === '/' ? '' : localizedPath}`;

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = fullCanonical;

    // 5. Robots directive: noindex for pending translation languages, index for translated
    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.name = 'robots';
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.content = isTranslated ? 'index, follow' : 'noindex, follow';

    // 6. Reciprocal hreflang alternate links (for genuinely available languages & x-default)
    // Remove old hreflang links first
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());

    AVAILABLE_TRANSLATIONS.forEach((availLang) => {
      const altPath = createLocalizedPath(basePath, availLang);
      const altHref = `${SITE_ORIGIN}${altPath === '/' ? '' : altPath}`;
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = availLang;
      link.href = altHref;
      document.head.appendChild(link);
    });

    // x-default hreflang pointing to default Spanish version
    const xDefaultHref = `${SITE_ORIGIN}${basePath === '/' ? '' : basePath}`;
    const xDefaultLink = document.createElement('link');
    xDefaultLink.rel = 'alternate';
    xDefaultLink.hreflang = 'x-default';
    xDefaultLink.href = xDefaultHref;
    document.head.appendChild(xDefaultLink);

    // 7. Helper for meta tags
    const setMetaTag = (attrName, attrValue, content) => {
      if (!content) return;
      let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    // 8. Open Graph Tags
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', fullCanonical);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:site_name', CONTACT_INFO.brandName);
    setMetaTag('property', 'og:locale', LOCALE_MAP[lang] || 'es_ES');
    setMetaTag('property', 'og:image', image);

    // 9. Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', image);

    // 10. JSON-LD Structured Data
    let scriptTag = document.getElementById('seo-json-ld');
    if (schema) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = 'seo-json-ld';
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(schema);
    } else if (scriptTag) {
      scriptTag.remove();
    }

    return () => {
      const tag = document.getElementById('seo-json-ld');
      if (tag) tag.remove();
    };
  }, [title, description, canonicalPath, image, type, schema, currentLanguage]);
}

/**
 * Pre-configured verified structured data generators
 */
export const getTravelAgencySchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  name: CONTACT_INFO.brandName,
  url: SITE_ORIGIN,
  description:
    'Agencia de viajes especializada en circuitos privados y personalizados por la India en español, inglés, francés y alemán, con chófer privado.',
  email: CONTACT_INFO.email,
  telephone: CONTACT_INFO.phone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: CONTACT_INFO.location.city,
    addressRegion: CONTACT_INFO.location.state,
    addressCountry: CONTACT_INFO.location.country
  },
  areaServed: {
    '@type': 'Country',
    name: 'India'
  },
  currenciesAccepted: 'EUR, USD',
  paymentAccepted: 'Transferencia bancaria, Tarjeta de crédito'
});

export const getTouristTripSchema = (tour, lang = 'es') => {
  if (!tour) return null;
  const dayPrefix = lang === 'en' ? 'Day' : lang === 'de' ? 'Tag' : lang === 'fr' ? 'Jour' : 'Día';
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: tour.title,
    description: tour.shortDescription || tour.description,
    touristType: Array.isArray(tour.travelStyle) ? tour.travelStyle : ['Cultural', 'Privado'],
    itinerary: Array.isArray(tour.itinerary)
      ? tour.itinerary.map((item) => ({
          '@type': 'Day',
          name: `${dayPrefix} ${item.day}: ${item.title}`,
          description: item.description
        }))
      : undefined
  };
};

export const getBreadcrumbSchema = (crumbs = []) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((crumb, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: crumb.name,
    item: crumb.url.startsWith('http') ? crumb.url : `${SITE_ORIGIN}${crumb.url}`
  }))
});
