import { useTranslation } from 'react-i18next';

type SupportedLocale = 'en' | 'fil';

const LOCALE_LABELS: Record<SupportedLocale, string> = {
  en:  'English',
  fil: 'Filipino',
};

export function useLanguage() {
  const { i18n } = useTranslation();

  const current = (i18n.language?.slice(0, 2) ?? 'en') as SupportedLocale;

  function setLocale(locale: SupportedLocale) {
    i18n.changeLanguage(locale);
  }

  function toggle() {
    setLocale(current === 'en' ? 'fil' : 'en');
  }

  return {
    current,
    label:     LOCALE_LABELS[current],
    locales:   Object.entries(LOCALE_LABELS) as [SupportedLocale, string][],
    setLocale,
    toggle,
  };
}
