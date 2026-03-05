
// import React from 'react';
// import { useTranslation } from 'react-i18next';
// import { setLanguage } from '../i18n';

// export default function LanguageSwitcher({ compact = false }) {
//   const { i18n } = useTranslation();
//   const current = i18n.language || 'en';

//   const changeLanguage = (lang) => {
//     setLanguage(lang);
//   };

//   const btnClass = (active) =>
//     `px-3 py-1 rounded-md border ${active ? 'bg-emerald-50 font-semibold' : 'bg-white'}`;

//   if (compact) {
//     return (
//       <select
//         value={current}
//         onChange={(e) => changeLanguage(e.target.value)}
//         className="px-2 py-1 border rounded text-sm"
//       >
//         <option value="en">English</option>
//         <option value="hi">हिन्दी</option>
//       </select>
//     );
//   }

//   return (
//     <div className="flex items-center gap-2">
//       <button onClick={() => changeLanguage('en')} className={btnClass(current === 'en')} aria-pressed={current === 'en'}>
//         English
//       </button>
//       <button onClick={() => changeLanguage('hi')} className={btnClass(current === 'hi')} aria-pressed={current === 'hi'}>
//         हिन्दी
//       </button>
//     </div>
//   );
// }



// src/components/LanguageSwitcher.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { setLanguage } from '../i18n';

export default function LanguageSwitcher({ compact = false }) {
    const { i18n } = useTranslation();
    const current = i18n.language || 'en';

    if (compact) {
        return (
            <select value={current} onChange={e => setLanguage(e.target.value)} className="px-2 py-1 border rounded text-sm">
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
            </select>
        );
    }

    return (
        <div className="flex gap-2">
            <button onClick={() => setLanguage('en')} className={current === 'en' ? 'font-semibold px-3 py-1 rounded border bg-emerald-50' : 'px-3 py-1 rounded border'}>
                English
            </button>
            <button onClick={() => setLanguage('hi')} className={current === 'hi' ? 'font-semibold px-3 py-1 rounded border bg-emerald-50' : 'px-3 py-1 rounded border'}>
                हिन्दी
            </button>
        </div>
    );
}
