import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import Spanish translation resources (Source Language)
import esCommon from '../locales/es/common.json';
import esHome from '../locales/es/home.json';
import esPackages from '../locales/es/packages.json';
import esTours from '../locales/es/tours.json';
import esGallery from '../locales/es/gallery.json';
import esTestimonials from '../locales/es/testimonials.json';
import esAbout from '../locales/es/about.json';
import esContact from '../locales/es/contact.json';
import esForms from '../locales/es/forms.json';
import esLegal from '../locales/es/legal.json';
import esNotFound from '../locales/es/notFound.json';

// Import English translation resources
import enCommon from '../locales/en/common.json';
import enHome from '../locales/en/home.json';
import enPackages from '../locales/en/packages.json';
import enTours from '../locales/en/tours.json';
import enGallery from '../locales/en/gallery.json';
import enTestimonials from '../locales/en/testimonials.json';
import enAbout from '../locales/en/about.json';
import enContact from '../locales/en/contact.json';
import enForms from '../locales/en/forms.json';
import enLegal from '../locales/en/legal.json';
import enNotFound from '../locales/en/notFound.json';

// Import German translation resources
import deCommon from '../locales/de/common.json';
import deHome from '../locales/de/home.json';
import dePackages from '../locales/de/packages.json';
import deTours from '../locales/de/tours.json';
import deGallery from '../locales/de/gallery.json';
import deTestimonials from '../locales/de/testimonials.json';
import deAbout from '../locales/de/about.json';
import deContact from '../locales/de/contact.json';
import deForms from '../locales/de/forms.json';
import deLegal from '../locales/de/legal.json';
import deNotFound from '../locales/de/notFound.json';

// Import French translation resources
import frCommon from '../locales/fr/common.json';
import frHome from '../locales/fr/home.json';
import frPackages from '../locales/fr/packages.json';
import frTours from '../locales/fr/tours.json';
import frGallery from '../locales/fr/gallery.json';
import frTestimonials from '../locales/fr/testimonials.json';
import frAbout from '../locales/fr/about.json';
import frContact from '../locales/fr/contact.json';
import frForms from '../locales/fr/forms.json';
import frLegal from '../locales/fr/legal.json';
import frNotFound from '../locales/fr/notFound.json';

/**
 * All recognized languages in India con Sky
 */
export const SUPPORTED_LANGUAGES = ['es', 'en', 'fr', 'de'];
export const DEFAULT_LANGUAGE = 'es';

/**
 * Languages with genuinely authored translation files currently available.
 * All 4 languages now authored with complete, validated translation files.
 */
export const AVAILABLE_TRANSLATIONS = ['es', 'en', 'fr', 'de'];

export const isLanguageTranslated = (lang) => {
  return AVAILABLE_TRANSLATIONS.includes((lang || '').toLowerCase());
};

/**
 * All namespaces used across the platform
 */
export const NAMESPACES = [
  'common',
  'home',
  'packages',
  'tours',
  'gallery',
  'testimonials',
  'about',
  'contact',
  'forms',
  'legal',
  'notFound'
];

export const resources = {
  es: {
    common: esCommon,
    home: esHome,
    packages: esPackages,
    tours: esTours,
    gallery: esGallery,
    testimonials: esTestimonials,
    about: esAbout,
    contact: esContact,
    forms: esForms,
    legal: esLegal,
    notFound: esNotFound
  },
  en: {
    common: enCommon,
    home: enHome,
    packages: enPackages,
    tours: enTours,
    gallery: enGallery,
    testimonials: enTestimonials,
    about: enAbout,
    contact: enContact,
    forms: enForms,
    legal: enLegal,
    notFound: enNotFound
  },
  de: {
    common: deCommon,
    home: deHome,
    packages: dePackages,
    tours: deTours,
    gallery: deGallery,
    testimonials: deTestimonials,
    about: deAbout,
    contact: deContact,
    forms: deForms,
    legal: deLegal,
    notFound: deNotFound
  },
  fr: {
    common: frCommon,
    home: frHome,
    packages: frPackages,
    tours: frTours,
    gallery: frGallery,
    testimonials: frTestimonials,
    about: frAbout,
    contact: frContact,
    forms: frForms,
    legal: frLegal,
    notFound: frNotFound
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,
    ns: NAMESPACES,
    defaultNS: 'common',
    interpolation: {
      escapeValue: false // React already escapes values safely
    },
    react: {
      useSuspense: false // Avoid unnecessary suspense loaders for local bundled bundles
    }
  });

export default i18n;
