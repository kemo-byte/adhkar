// src/components/AppDownloadSection.js
import React, { useState } from 'react';
import { useLang } from '../context/LanguageContext';

const AppDownloadSection = () => {
  const { t } = useLang();
  const [showIosNotice, setShowIosNotice] = useState(false);

  // Direct Android App download link (configurable via env or fallback)
  const androidDownloadUrl = process.env.REACT_APP_ANDROID_DOWNLOAD_URL || '/adhkar.apk';

  const handleIosClick = (e) => {
    e.preventDefault();
    setShowIosNotice(true);
    setTimeout(() => {
      setShowIosNotice(false);
    }, 3500);
  };

  return (
    <div className="w-full max-w-sm mb-6 animate-slide-up">
      <div className="glass-card rounded-3xl p-5 border border-gold-200/60 dark:border-gold-900/30 shadow-lg relative overflow-hidden">
        {/* Subtle background glow decoration */}
        <div className="absolute -top-10 -right-10 w-28 h-28 bg-gold-400/10 dark:bg-gold-500/10 rounded-full blur-xl pointer-events-none" />

        {/* ── Section Header ── */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-gold-100 dark:bg-gold-900/40 text-gold-600 dark:text-gold-400 flex items-center justify-center shrink-0 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="flex-1 text-start">
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base leading-snug">
              {t('downloadAppTitle')}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
              {t('downloadAppDesc')}
            </p>
          </div>
        </div>

        {/* ── Download Buttons Grid ── */}
        <div className="grid grid-cols-2 gap-3 mt-3">

          {/* Android / Google Play Store Button */}
          <a
            id="download-android-btn"
            href={androidDownloadUrl}
            target={androidDownloadUrl !== '#' ? "_blank" : "_self"}
            rel="noopener noreferrer"
            className="group flex flex-col items-center justify-center p-3 rounded-2xl
                       bg-slate-900 text-white dark:bg-slate-950/90 dark:text-slate-100
                       hover:bg-slate-800 dark:hover:bg-slate-900
                       border border-slate-700/50 hover:border-gold-400/80
                       shadow-md hover:shadow-gold-500/10 active:scale-95 transition-all duration-200"
          >
            <div className="flex items-center gap-2 mb-1">
              {/* Google Play Colorful Triangle SVG */}
              <svg className="w-5 h-5 shrink-0 group-hover:scale-110 transition-transform" viewBox="0 0 512 512">
                <path fill="#410593" d="M33.4 12.3C27.6 15.6 24 21.8 24 28.5v455c0 6.7 3.6 12.9 9.4 16.2l242.9-243.7L33.4 12.3z"/>
                <path fill="#00e4ff" d="M375.4 340.9l-99.1-97.1 99.1-97.1 110.2 63.8c12.2 7.1 12.2 24.6 0 31.7l-110.2 98.7z"/>
                <path fill="#ff3a44" d="M276.3 243.8l99.1 97.1-55.7 55.7-219.7-226.6 176.3 73.8z"/>
                <path fill="#00f076" d="M100 120.3L319.7 266l55.7-55.7-99.1-97.1L100 120.3z"/>
              </svg>
              <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">
                {t('androidLabel')}
              </span>
            </div>
            <span className="font-bold text-xs text-center text-slate-100">
              {t('googlePlayBtn')}
            </span>
          </a>

          {/* iOS / App Store Button (Coming Soon) */}
          <button
            id="download-ios-btn"
            type="button"
            onClick={handleIosClick}
            className="relative flex flex-col items-center justify-center p-3 rounded-2xl
                       bg-slate-100/90 text-slate-700 dark:bg-navy-700/60 dark:text-slate-300
                       border border-slate-200 dark:border-navy-600
                       hover:bg-slate-200/80 dark:hover:bg-navy-700
                       active:scale-95 transition-all duration-200 group"
          >
            {/* "Coming Soon" Badge */}
            <span className="absolute -top-2 -right-2 rtl:-right-auto rtl:-left-2 px-2 py-0.5
                             bg-amber-500 text-white dark:bg-amber-600
                             text-[9px] font-bold rounded-full shadow-sm">
              {t('comingSoon')}
            </span>

            <div className="flex items-center gap-2 mb-1">
              {/* Apple Logo SVG */}
              <svg className="w-5 h-5 shrink-0 text-slate-800 dark:text-slate-200 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.04c.67-.81 1.13-1.94.99-3.04-.97.04-2.18.65-2.87 1.45-.62.72-1.16 1.87-1.01 2.98 1.09.08 2.22-.57 2.89-1.39z"/>
              </svg>
              <span className="text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400 tracking-wider">
                {t('iosLabel')}
              </span>
            </div>
            <span className="font-bold text-xs text-center text-slate-700 dark:text-slate-200">
              {t('appStoreBtn')}
            </span>
          </button>

        </div>

        {/* ── iOS Coming Soon Toast / Notice ── */}
        {showIosNotice && (
          <div className="mt-3 px-3 py-2 bg-amber-50 dark:bg-amber-900/40 border border-amber-200 dark:border-amber-700/60 rounded-xl text-xs text-amber-800 dark:text-amber-300 text-center animate-fade-in">
            🍎 {t('notAvailableIos')}
          </div>
        )}
      </div>
    </div>
  );
};

export default AppDownloadSection;
