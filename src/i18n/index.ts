/**
 * Internationalisation — react-i18next
 *
 * Supported locales:
 *   en — English (default)
 *   fil — Filipino (Tagalog)
 *
 * Usage:
 *   const { t } = useTranslation();
 *   t('nav.home')         // → "Home" | "Home"
 *   t('score.serving')    // → "Serving" | "Naghahain"
 *
 * Add VITE_DEFAULT_LOCALE=fil to .env.local to default to Filipino.
 */
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en  from './locales/en.json';
import fil from './locales/fil.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en:  { translation: en  },
      fil: { translation: fil },
    },
    fallbackLng:    'en',
    lng:            import.meta.env.VITE_DEFAULT_LOCALE ?? undefined,
    interpolation:  { escapeValue: false },
    detection: {
      order:  ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;
