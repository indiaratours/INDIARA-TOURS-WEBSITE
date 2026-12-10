import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import './LanguageSwitcher.css';

/**
 * Reusable LanguageSwitcher Component
 * Accessible dropdown supporting ES (default), EN, FR, and DE with local storage persistence
 * and i18next + URL route synchronization.
 */
export default function LanguageSwitcher({ className = '' }) {
  const { t } = useTranslation('common');
  const { currentLanguage, currentLanguageDetails, languages, changeLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isOpen]);

  // Handle Escape key
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
        const trigger = dropdownRef.current?.querySelector('button');
        trigger?.focus();
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelectLanguage = (code) => {
    changeLanguage(code);
    setIsOpen(false);
  };

  return (
    <div className={`lang-switcher ${className}`.trim()} ref={dropdownRef}>
      <button
        type="button"
        className={`lang-switcher__trigger ${isOpen ? 'lang-switcher__trigger--open' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={t('languages.current_aria', {
          name: currentLanguageDetails.name,
          defaultValue: `Idioma seleccionado: ${currentLanguageDetails.name}. Cambiar idioma`
        })}
      >
        <span className="lang-switcher__globe" aria-hidden="true">
          <Globe size={16} />
        </span>
        <span className="lang-switcher__current-code">{currentLanguage.toUpperCase()}</span>
        <span className="lang-switcher__chevron" aria-hidden="true">
          <ChevronDown size={14} />
        </span>
      </button>

      {isOpen && (
        <ul
          className="lang-switcher__menu"
          role="listbox"
          aria-label={t('languages.select_aria', 'Seleccionar idioma')}
        >
          {languages.map((lang) => {
            const isSelected = lang.code === currentLanguage;
            return (
              <li key={lang.code} role="none">
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`lang-switcher__item ${isSelected ? 'lang-switcher__item--active' : ''}`}
                  onClick={() => handleSelectLanguage(lang.code)}
                >
                  <span className="lang-switcher__item-left">
                    <span className="lang-switcher__flag" aria-hidden="true">
                      {lang.flag}
                    </span>
                    <span className="lang-switcher__item-name">{lang.name}</span>
                  </span>
                  {isSelected && (
                    <span className="lang-switcher__check" aria-hidden="true">
                      <Check size={14} />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
