// // src/i18n.js
// import i18n from 'i18next';
// import { initReactI18next } from 'react-i18next';

// const resources = {
//   en: {
//     translation: {
//       // Header / Nav
//       "lenDen": "LenDen",
//       "smart_money_manager": "Smart Money Manager",
//       "dashboard": "Dashboard",
//       "transactions": "Transactions",
//       "add_new_loan": "Add New Loan",
//       "view_profile": "View Profile",
//       "my_profile": "My Profile",
//       "settings": "Settings",
//       "sign_out": "Sign Out",
//       "signing_out": "Signing Out...",
//       // other (mobile)
//       "notifications": "Notifications"
//     }
//   },
//   hi: {
//     translation: {
//       // Header / Nav
//       "lenDen": "लेनडेन",
//       "smart_money_manager": "स्मार्ट मनी मैनेजर",
//       "dashboard": "डैशबोर्ड",
//       "transactions": "लेन-देन",
//       "add_new_loan": "नया ऋण जोड़ें",
//       "view_profile": "प्रोफ़ाइल देखें",
//       "my_profile": "मेरी प्रोफ़ाइल",
//       "settings": "सेटिंग्स",
//       "sign_out": "साइन आउट",
//       "signing_out": "साइन आउट हो रहा है...",
//       // other (mobile)
//       "notifications": "सूचनाएँ"
//     }
//   }
// };

// function getInitialLanguage() {
//   try {
//     const saved = localStorage.getItem('app_lang');
//     if (saved) return saved;
//   } catch (e) {}
//   const nav = navigator.language || navigator.userLanguage || 'en';
//   return nav.split('-')[0];
// }

// i18n
//   .use(initReactI18next)
//   .init({
//     resources,
//     lng: getInitialLanguage(),
//     fallbackLng: 'en',
//     interpolation: { escapeValue: false },
//     react: { useSuspense: false }
//   });

// export function setLanguage(lang) {
//   i18n.changeLanguage(lang);
//   try { localStorage.setItem('app_lang', lang); } catch (e) {}
// }

// export default i18n;






// src/i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import hi from './locales/hi.json';

const resources = { en: { translation: en }, hi: { translation: hi } };

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem('app_lang');
    if (saved) return saved;
  } catch (e) { }
  const nav = navigator.language || navigator.userLanguage || 'en';
  return nav.split('-')[0];
}

i18n.use(initReactI18next).init({
  resources,
  lng: getInitialLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  react: { useSuspense: false }
});

export function setLanguage(lang) {
  i18n.changeLanguage(lang);
  try { localStorage.setItem('app_lang', lang); } catch (e) { }
}

export default i18n;
