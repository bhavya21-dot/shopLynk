import 'intl-pluralrules';
import { initReactI18next } from 'react-i18next';
import i18next from 'i18next';
import { defaultLang, languageResources } from './languageConfig';

i18next.use(initReactI18next).init({
  resources: languageResources,
  fallbackLng: defaultLang,
  lng: defaultLang,
  interpolation: {
    escapeValue: false,
  },
});

export default i18next;
