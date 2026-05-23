// src/components/LanguageToggle.js
import React from 'react';
import { useLang } from '../context/LanguageContext';

const LanguageToggle = () => {
  const { lang, toggleLang } = useLang();

  return (
    <button
      id="language-toggle-btn"
      onClick={toggleLang}
      aria-label="Toggle language"
      className="w-9 h-9 flex items-center justify-center rounded-full text-xs font-bold
                 bg-white/80 dark:bg-navy-700 border border-slate-200 dark:border-navy-600
                 text-slate-700 dark:text-slate-200
                 hover:bg-gold-50 dark:hover:bg-navy-600 hover:border-gold-400 transition-all duration-200
                 shadow-sm active:scale-95"
    >
      {lang === 'ar' ? 'EN' : 'ع'}
    </button>
  );
};

export default LanguageToggle;
