import { useContext } from 'react';
import { LanguageContext } from '../context/languageContextInstance';

/**
 * Custom hook to consume the centralized LanguageContext
 */
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
