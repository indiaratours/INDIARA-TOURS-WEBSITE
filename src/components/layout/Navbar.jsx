import { useState, useEffect, useRef, useMemo } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, ArrowRight } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';
import Button from '../ui/Button';
import Container from '../ui/Container';
import { useLanguage } from '../../hooks/useLanguage';
import { stripLanguageFromPath, createLocalizedPath } from '../../utils/localizedRoutes';
import './Navbar.css';

/**
 * Responsive Navbar Component - Indiara Tours
 * Includes sticky positioning, scroll detection, i18next language switcher,
 * localized route preservation, and mobile drawer with body scroll lock.
 */
export default function Navbar() {
  const { t } = useTranslation('common');
  const { currentLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const drawerRef = useRef(null);

  // Dynamic nav links mapped to current language
  const navLinks = useMemo(() => [
    { rawPath: '/', label: t('nav.home', 'Inicio'), exact: true },
    { rawPath: '/packages', label: t('nav.packages', 'Paquetes'), isTourRoot: true },
    { rawPath: '/gallery', label: t('nav.gallery', 'Galería') },
    { rawPath: '/testimonials', label: t('nav.testimonials', 'Testimonios') },
    { rawPath: '/about', label: t('nav.about', 'Sobre Nosotros') },
    { rawPath: '/contact', label: t('nav.contact', 'Contacto') }
  ], [t]);

  // Scroll detection to deepen background and add elevation shadow
  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 20);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  // Close mobile drawer on browser back/forward navigation
  useEffect(() => {
    function handlePopState() {
      setMobileMenuOpen(false);
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [mobileMenuOpen]);

  // Close mobile menu on Escape key
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    }

    if (mobileMenuOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [mobileMenuOpen]);

  // Helper to determine if link is active by comparing base paths
  const currentBasePath = stripLanguageFromPath(location.pathname);
  const isLinkActive = (item) => {
    if (item.exact) {
      return currentBasePath === item.rawPath;
    }
    if (item.isTourRoot) {
      return currentBasePath === '/packages' || currentBasePath.startsWith('/packages/');
    }
    return currentBasePath === item.rawPath;
  };

  const homeHref = createLocalizedPath('/', currentLanguage);
  const packagesHref = createLocalizedPath('/packages', currentLanguage);

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <Container size="xl">
        <div className="navbar__container">
          {/* Brand Logo Treatment */}
          <Link
            to={homeHref}
            className="navbar__brand"
            aria-label={t('nav.brand_aria', 'Indiara Tours - Ir a la página principal')}
          >
            <span className="navbar__brand-icon">
              <img
                src="/images/indiara-tours-logo.png"
                alt={t('nav.logo_alt', 'Logo oficial de Indiara Tours')}
                className="navbar__brand-logo-img"
              />
            </span>
            <div className="navbar__brand-text">
              <span className="navbar__brand-title">
                {t('nav.brand_title', 'Indiara')} <span className="navbar__brand-accent">{t('nav.brand_accent', 'Tours')}</span>
              </span>
              <span className="navbar__brand-sub">{t('nav.brand_sub', 'Viajes Exclusivos')}</span>
            </div>
          </Link>

          {/* Center Navigation (Desktop) */}
          <nav className="navbar__nav-desktop" aria-label="Navegación principal">
            {navLinks.map((item) => {
              const active = isLinkActive(item);
              const href = createLocalizedPath(item.rawPath, currentLanguage);
              return (
                <NavLink
                  key={item.rawPath}
                  to={href}
                  end={item.exact}
                  className={`navbar__link ${active ? 'navbar__link--active' : ''}`}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Action Bar (Desktop) */}
          <div className="navbar__actions">
            <LanguageSwitcher />
            <Button
              to={packagesHref}
              variant="primary"
              size="sm"
              rightIcon={<ArrowRight size={14} />}
            >
              {t('btn.explore_trips', 'Explorar Viajes')}
            </Button>
          </div>

          {/* Mobile Right Controls */}
          <div className="navbar__mobile-bar">
            <LanguageSwitcher />
            <button
              type="button"
              className={`navbar__hamburger ${mobileMenuOpen ? 'navbar__hamburger--active' : ''}`}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="navbar__mobile-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación móvil"
        >
          <ul className="navbar__mobile-nav-list">
            {navLinks.map((item) => {
              const active = isLinkActive(item);
              const href = createLocalizedPath(item.rawPath, currentLanguage);
              return (
                <li key={item.rawPath}>
                  <Link
                    to={href}
                    className={`navbar__mobile-link ${active ? 'navbar__mobile-link--active' : ''}`}
                    onClick={closeMobileMenu}
                  >
                    <span>{item.label}</span>
                    <span className="navbar__mobile-link-arrow" aria-hidden="true">→</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="navbar__mobile-cta-wrap">
            <Button
              to={packagesHref}
              variant="primary"
              size="lg"
              fullWidth
              rightIcon={<ArrowRight size={16} />}
              onClick={closeMobileMenu}
            >
              {t('btn.explore_trips', 'Explorar Viajes')}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
