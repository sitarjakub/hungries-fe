import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import translationEn from '@/locales/en/translation.json';
import translationCs from '@/locales/cs/translation.json';

export const resources = {
  en: {
      translation: translationEn,
  },
  cs: {
      translation: translationCs,
  },
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: true,
    fallbackLng: 'cs',
    resources,
  });

export default i18n;