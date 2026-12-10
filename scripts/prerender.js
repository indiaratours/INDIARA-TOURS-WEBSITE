/* global process */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTACT_INFO } from '../src/data/contactInfo.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('[prerender] dist/index.html not found. Run "vite build" first.');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf-8');
const BASE_URL = CONTACT_INFO.domain;
const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80';

const LANGUAGES = ['es', 'en', 'de', 'fr'];
const LOCALE_MAP = {
  es: 'es_ES',
  en: 'en_US',
  de: 'de_DE',
  fr: 'fr_FR'
};

const TOUR_SLUGS = [
  'gran-norte-de-la-india',
  'rajasthan-clasico',
  'rutas-del-rajasthan',
  'triangulo-dorado-templos-ganges',
  'gt-udaipur-varanasi',
  'norte-india-haridwar-rishikesh',
  'viaje-sur-de-la-india',
  'viaje-de-kerala',
  'sur-de-la-india-goa'
];

// Load translations for all languages
const translations = {};
LANGUAGES.forEach((lang) => {
  const dir = path.join(projectRoot, 'src', 'locales', lang);
  translations[lang] = {
    home: JSON.parse(fs.readFileSync(path.join(dir, 'home.json'), 'utf-8')),
    packages: JSON.parse(fs.readFileSync(path.join(dir, 'packages.json'), 'utf-8')),
    gallery: JSON.parse(fs.readFileSync(path.join(dir, 'gallery.json'), 'utf-8')),
    testimonials: JSON.parse(fs.readFileSync(path.join(dir, 'testimonials.json'), 'utf-8')),
    about: JSON.parse(fs.readFileSync(path.join(dir, 'about.json'), 'utf-8')),
    contact: JSON.parse(fs.readFileSync(path.join(dir, 'contact.json'), 'utf-8')),
    legal: JSON.parse(fs.readFileSync(path.join(dir, 'legal.json'), 'utf-8')),
    tours: JSON.parse(fs.readFileSync(path.join(dir, 'tours.json'), 'utf-8'))
  };
});

// Define core pages getter
function getCorePages(lang) {
  const t = translations[lang];
  const brand = CONTACT_INFO.brandName;
  return [
    {
      basePath: '/',
      title: t.home.seo?.title || `${brand} | Exclusive Private Tours in India`,
      description: t.home.seo?.description || 'Exclusive and tailor-made private journeys in India.',
      changefreq: 'weekly',
      priority: '1.0'
    },
    {
      basePath: '/packages',
      title: t.packages.seo?.title || `India Tour Packages | ${brand}`,
      description: t.packages.seo?.description || 'Explore private and tailor-made tour packages across India.',
      changefreq: 'weekly',
      priority: '0.9'
    },
    {
      basePath: '/gallery',
      title: t.gallery.seo?.title || `Photo Gallery | ${brand}`,
      description: t.gallery.seo?.description || `Authentic photography from ${brand} journeys.`,
      changefreq: 'monthly',
      priority: '0.7'
    },
    {
      basePath: '/testimonials',
      title: t.testimonials.seo?.title || `Traveler Testimonials | ${brand}`,
      description: t.testimonials.seo?.description || 'Verified traveler reviews and video testimonials.',
      changefreq: 'monthly',
      priority: '0.8'
    },
    {
      basePath: '/about',
      title: t.about.seo?.title || `About Us | ${brand}`,
      description: t.about.seo?.description || 'Specialists in private, bespoke travel across India.',
      changefreq: 'monthly',
      priority: '0.7'
    },
    {
      basePath: '/contact',
      title: t.contact.seo?.title || `Contact & 24/7 Support | ${brand}`,
      description: t.contact.seo?.description || 'Get in touch to design your custom private journey in India.',
      changefreq: 'monthly',
      priority: '0.8'
    },
    {
      basePath: '/privacy-policy',
      title: t.legal.privacy?.seo_title || `Privacy Policy | ${brand}`,
      description: t.legal.privacy?.seo_desc || 'Privacy policy and data protection information.',
      changefreq: 'yearly',
      priority: '0.3'
    },
    {
      basePath: '/terms',
      title: t.legal.terms?.seo_title || `Terms & Conditions | ${brand}`,
      description: t.legal.terms?.seo_desc || `Terms and conditions for ${brand} services.`,
      changefreq: 'yearly',
      priority: '0.3'
    },
    {
      basePath: '/cookie-policy',
      title: t.legal.cookie?.seo_title || `Cookie Policy | ${brand}`,
      description: t.legal.cookie?.seo_desc || 'Cookie usage policy and preferences.',
      changefreq: 'yearly',
      priority: '0.3'
    },
    {
      basePath: '/cancellation-policy',
      title: t.legal.cancellation?.seo_title || `Cancellation Policy | ${brand}`,
      description: t.legal.cancellation?.seo_desc || 'Cancellation and refund terms for private tours.',
      changefreq: 'yearly',
      priority: '0.3'
    },
    {
      basePath: '/booking-conditions',
      title: t.legal.booking?.seo_title || `Booking Conditions | ${brand}`,
      description: t.legal.booking?.seo_desc || 'Formal booking terms and reservation conditions.',
      changefreq: 'yearly',
      priority: '0.3'
    },
    {
      basePath: '/legal-notice',
      title: t.legal.legal_notice?.seo_title || `Legal Notice | ${brand}`,
      description: t.legal.legal_notice?.seo_desc || 'Legal notice and company identification.',
      changefreq: 'yearly',
      priority: '0.3'
    }
  ];
}

// Get tour pages for a given language
function getTourPages(lang) {
  const t = translations[lang];
  return TOUR_SLUGS.map((slug) => {
    const tourData = t.tours.items?.[slug] || {};
    return {
      basePath: `/packages/${slug}`,
      slug,
      tourData,
      title: tourData.seo?.title || `${tourData.title || slug} | ${CONTACT_INFO.brandName}`,
      description: tourData.seo?.description || tourData.shortDescription || tourData.description || 'Private bespoke tour in India.',
      changefreq: 'weekly',
      priority: '0.9'
    };
  });
}

// Build all pages metadata
const allPagesMeta = [];
LANGUAGES.forEach((lang) => {
  const core = getCorePages(lang);
  const tours = getTourPages(lang);
  [...core, ...tours].forEach((page) => {
    allPagesMeta.push({
      ...page,
      lang,
      localizedPath: lang === 'es'
        ? page.basePath
        : `/${lang}${page.basePath === '/' ? '' : page.basePath}`
    });
  });
});

console.log(`[prerender] Generating static HTML for ${allPagesMeta.length} multilingual pages across [${LANGUAGES.join(', ')}]...`);

// Helper to escape HTML attributes
function escapeAttr(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Render each route
allPagesMeta.forEach((page) => {
  const { lang, basePath, localizedPath, title, description, tourData } = page;
  const canonicalUrl = `${BASE_URL}${localizedPath === '/' ? '' : localizedPath}`;

  let html = template;

  // 1. Update <html lang="...">
  html = html.replace(/<html[^>]*>/i, `<html lang="${lang}">`);

  // 2. Update <title>
  html = html.replace(/<title>.*?<\/title>/i, `<title>${escapeAttr(title)}</title>`);

  // 3. Update or inject meta description
  if (html.includes('<meta name="description"')) {
    html = html.replace(/<meta name="description" content=".*?"\s*\/?>/i, `<meta name="description" content="${escapeAttr(description)}" />`);
  } else {
    html = html.replace('</head>', `  <meta name="description" content="${escapeAttr(description)}" />\n</head>`);
  }

  // 4. Construct reciprocal alternate hreflang tags
  const esUrl = `${BASE_URL}${basePath === '/' ? '' : basePath}`;
  const enUrl = `${BASE_URL}/en${basePath === '/' ? '' : basePath}`;
  const deUrl = `${BASE_URL}/de${basePath === '/' ? '' : basePath}`;
  const frUrl = `${BASE_URL}/fr${basePath === '/' ? '' : basePath}`;

  // 5. Generate JSON-LD Schema
  let schemaJson = '';
  if (tourData && tourData.title) {
    const dayPrefix = lang === 'en' ? 'Day' : lang === 'de' ? 'Tag' : lang === 'fr' ? 'Jour' : 'Día';
    const schemaObj = {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: tourData.title,
      description: tourData.shortDescription || tourData.description || description,
      touristType: Array.isArray(tourData.travelStyle) ? tourData.travelStyle : ['Cultural', 'Privado'],
      itinerary: Array.isArray(tourData.itinerary)
        ? tourData.itinerary.map((it) => ({
            '@type': 'Day',
            name: `${dayPrefix} ${it.day}: ${it.title}`,
            description: it.description
          }))
        : undefined
    };
    schemaJson = `\n  <script type="application/ld+json" id="seo-json-ld">${JSON.stringify(schemaObj)}</script>`;
  } else if (basePath === '/') {
    const schemaObj = {
      '@context': 'https://schema.org',
      '@type': 'TravelAgency',
      name: CONTACT_INFO.brandName,
      url: BASE_URL,
      description: description,
      email: CONTACT_INFO.email,
      telephone: CONTACT_INFO.phone,
      address: {
        '@type': 'PostalAddress',
        addressLocality: CONTACT_INFO.location.city,
        addressRegion: CONTACT_INFO.location.state,
        addressCountry: CONTACT_INFO.location.country
      },
      areaServed: { '@type': 'Country', name: 'India' }
    };
    schemaJson = `\n  <script type="application/ld+json" id="seo-json-ld">${JSON.stringify(schemaObj)}</script>`;
  }

  const metaBlock = `
  <link rel="canonical" href="${canonicalUrl}" />
  <link rel="alternate" hreflang="es" href="${esUrl}" />
  <link rel="alternate" hreflang="en" href="${enUrl}" />
  <link rel="alternate" hreflang="de" href="${deUrl}" />
  <link rel="alternate" hreflang="fr" href="${frUrl}" />
  <link rel="alternate" hreflang="x-default" href="${esUrl}" />
  <meta property="og:title" content="${escapeAttr(title)}" />
  <meta property="og:description" content="${escapeAttr(description)}" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:locale" content="${LOCALE_MAP[lang] || 'es_ES'}" />
  <meta property="og:site_name" content="${escapeAttr(CONTACT_INFO.brandName)}" />
  <meta property="og:image" content="${DEFAULT_IMAGE}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeAttr(title)}" />
  <meta name="twitter:description" content="${escapeAttr(description)}" />
  <meta name="twitter:image" content="${DEFAULT_IMAGE}" />
  <meta name="robots" content="index, follow" />${schemaJson}
  `;

  // Clean out any old canonical or alternate tags
  html = html.replace(/<link rel="canonical".*?>/gi, '');
  html = html.replace(/<link rel="alternate" hreflang.*?>/gi, '');
  html = html.replace('</head>', `${metaBlock}\n</head>`);

  // Determine output directory
  let outDir;
  if (localizedPath === '/') {
    outDir = distDir;
  } else {
    outDir = path.join(distDir, localizedPath.replace(/^\//, ''));
  }

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
});

// Update sitemap.xml with full reciprocal alternate entries for all 84 pages
console.log('[prerender] Generating multilingual sitemap.xml for 84 URLs...');

const today = new Date().toISOString().split('T')[0];
let sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
`;

// Group by basePath so each language version of a route has reciprocal links
const baseRoutes = [
  ...getCorePages('es'),
  ...getTourPages('es')
];

baseRoutes.forEach((route) => {
  const bp = route.basePath;
  const esUrl = `${BASE_URL}${bp === '/' ? '' : bp}`;
  const enUrl = `${BASE_URL}/en${bp === '/' ? '' : bp}`;
  const deUrl = `${BASE_URL}/de${bp === '/' ? '' : bp}`;
  const frUrl = `${BASE_URL}/fr${bp === '/' ? '' : bp}`;

  const alternatesXml = `    <xhtml:link rel="alternate" hreflang="es" href="${esUrl}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="de" href="${deUrl}" />
    <xhtml:link rel="alternate" hreflang="fr" href="${frUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${esUrl}" />`;

  // ES entry
  sitemapXml += `  <url>
    <loc>${esUrl}</loc>
${alternatesXml}
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq || 'weekly'}</changefreq>
    <priority>${route.priority || '0.8'}</priority>
  </url>
`;

  // EN entry
  sitemapXml += `  <url>
    <loc>${enUrl}</loc>
${alternatesXml}
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq || 'weekly'}</changefreq>
    <priority>${route.priority || '0.8'}</priority>
  </url>
`;

  // DE entry
  sitemapXml += `  <url>
    <loc>${deUrl}</loc>
${alternatesXml}
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq || 'weekly'}</changefreq>
    <priority>${route.priority || '0.8'}</priority>
  </url>
`;

  // FR entry
  sitemapXml += `  <url>
    <loc>${frUrl}</loc>
${alternatesXml}
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq || 'weekly'}</changefreq>
    <priority>${route.priority || '0.8'}</priority>
  </url>
`;
});

sitemapXml += `</urlset>\n`;

// Write to public/ and dist/
fs.writeFileSync(path.join(projectRoot, 'public', 'sitemap.xml'), sitemapXml, 'utf-8');
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

console.log('[prerender] Prerendering complete! 84 localized HTML pages and sitemap.xml generated.');
