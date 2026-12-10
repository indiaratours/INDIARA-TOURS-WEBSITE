import { lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import RootLayout from './components/layout/RootLayout';
import './App.css';

// Lazy-loaded main pages
const HomePage = lazy(() => import('./pages/Home'));
const PackagesPage = lazy(() => import('./pages/Packages'));
const TourDetailsPage = lazy(() => import('./pages/TourDetails'));
const GalleryPage = lazy(() => import('./pages/Gallery'));
const TestimonialsPage = lazy(() => import('./pages/Testimonials'));
const AboutPage = lazy(() => import('./pages/About'));
const ContactPage = lazy(() => import('./pages/Contact'));

// Lazy-loaded legal pages
const PrivacyPolicyPage = lazy(() => import('./pages/Legal/PrivacyPolicy'));
const TermsConditionsPage = lazy(() => import('./pages/Legal/TermsConditions'));
const CookiePolicyPage = lazy(() => import('./pages/Legal/CookiePolicy'));
const CancellationPolicyPage = lazy(() => import('./pages/Legal/CancellationPolicy'));
const BookingConditionsPage = lazy(() => import('./pages/Legal/BookingConditions'));
const LegalNoticePage = lazy(() => import('./pages/Legal/LegalNotice'));

// Fallback 404
const NotFoundPage = lazy(() => import('./pages/NotFound'));

/**
 * Redirects '/es/*' to canonical '/*' to prevent duplicate content for Spanish.
 */
function EsRedirect() {
  const location = useLocation();
  const target = location.pathname.replace(/^\/es(\/|$)/, '/') + location.search + location.hash;
  return <Navigate to={target || '/'} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <Routes>
          {/* Spanish Canonical Redirect: /es/* -> /* */}
          <Route path="/es/*" element={<EsRedirect />} />
          <Route path="/es" element={<Navigate to="/" replace />} />

          {/* Primary Spanish Routes (Default Language - No Prefix) */}
          <Route path="/" element={<RootLayout />}>
            <Route index element={<HomePage />} />
            <Route path="packages" element={<PackagesPage />} />
            <Route path="packages/:slug" element={<TourDetailsPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="testimonials" element={<TestimonialsPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />

            {/* Legal Routes */}
            <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="terms" element={<TermsConditionsPage />} />
            <Route path="terms-and-conditions" element={<TermsConditionsPage />} />
            <Route path="cookie-policy" element={<CookiePolicyPage />} />
            <Route path="cancellation-policy" element={<CancellationPolicyPage />} />
            <Route path="booking-conditions" element={<BookingConditionsPage />} />
            <Route path="legal-notice" element={<LegalNoticePage />} />
          </Route>

          {/* Multilingual Routes for English (/en), German (/de), French (/fr) */}
          {['en', 'de', 'fr'].map((lang) => (
            <Route key={lang} path={`/${lang}`} element={<RootLayout />}>
              <Route index element={<HomePage />} />
              <Route path="packages" element={<PackagesPage />} />
              <Route path="packages/:slug" element={<TourDetailsPage />} />
              <Route path="gallery" element={<GalleryPage />} />
              <Route path="testimonials" element={<TestimonialsPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="contact" element={<ContactPage />} />

              {/* Legal Routes */}
              <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="terms" element={<TermsConditionsPage />} />
              <Route path="terms-and-conditions" element={<TermsConditionsPage />} />
              <Route path="cookie-policy" element={<CookiePolicyPage />} />
              <Route path="cancellation-policy" element={<CancellationPolicyPage />} />
              <Route path="booking-conditions" element={<BookingConditionsPage />} />
              <Route path="legal-notice" element={<LegalNoticePage />} />
            </Route>
          ))}

          {/* 404 Fallback Route */}
          <Route path="*" element={<RootLayout><NotFoundPage /></RootLayout>} />
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  );
}
