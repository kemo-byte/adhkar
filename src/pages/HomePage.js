// src/pages/HomePage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';
import LanguageToggle from '../components/LanguageToggle';
import AddDhikrModal from '../components/AddDhikrModal';
import { useAdhkar }      from '../context/AdhkarContext';
import { useAuth }        from '../context/AuthContext';
import { useLang }        from '../context/LanguageContext';
import { useCompletion }  from '../context/CompletionContext';

const HomePage = () => {
  const navigate = useNavigate();
  const { offline } = useAdhkar();
  const { currentUser } = useAuth();
  const { t, isRTL }   = useLang();
  const { isCompletedToday, getTotalCompletions, getStreak } = useCompletion();
  const [showAdd,      setShowAdd] = useState(false);
  const [showIntro,    setShowIntro] = useState(true);

  const morningDone = isCompletedToday('morning');
  const eveningDone = isCompletedToday('evening');
  const otherDone   = isCompletedToday('other');
  const totalCompletions = getTotalCompletions();
  const streak = getStreak();

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className="min-h-screen bg-gradient-to-b from-slate-100 to-blue-50 dark:from-navy-900 dark:to-navy-800
                 flex flex-col items-center px-6 py-8 animate-fade-in"
    >

      {/* ── Header ── */}
      <div className="w-full max-w-sm flex justify-between items-center mb-3">
        <LanguageToggle />
        <ThemeToggle />
      </div>

      {/* ── Offline banner ── */}
      {offline && (
        <div className="w-full max-w-sm mb-3 px-4 py-2 bg-amber-100 dark:bg-amber-900/40
                        border border-amber-300 dark:border-amber-700 rounded-xl
                        text-amber-800 dark:text-amber-200 text-sm text-center">
          {t('offline')}
        </div>
      )}

      {/* ── Intro Banner ── */}
      {showIntro && (
        <div className="w-full max-w-sm mb-5 relative animate-slide-up">
          <div className="glass-card rounded-2xl p-4 border-l-4 border-gold-500 rtl:border-l-0 rtl:border-r-4">
            <button
              id="close-intro-btn"
              onClick={() => setShowIntro(false)}
              className="absolute top-2 left-2 rtl:left-auto rtl:right-2 w-6 h-6 flex items-center justify-center
                         rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
              aria-label="close intro"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-3 font-medium pr-4 rtl:pr-5 rtl:pl-4
                          text-end rtl:text-start">
              {t('introBanner')}
            </p>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-400
                              bg-amber-50 dark:bg-amber-900/30 rounded-xl px-3 py-2">
                <span className="text-base">🌅</span>
                <span className={isRTL ? 'text-right' : 'text-left'}>{t('morningTime')}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400
                              bg-blue-50 dark:bg-blue-900/30 rounded-xl px-3 py-2">
                <span className="text-base">🌙</span>
                <span className={isRTL ? 'text-right' : 'text-left'}>{t('eveningTime')}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Logo ── */}
      <div className="flex flex-col items-center mb-8 mt-2 animate-slide-up">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gold-100 to-gold-200 dark:from-navy-700 dark:to-navy-600
                        flex items-center justify-center shadow-xl mb-5">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-14 h-14 text-gold-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-1 arabic-text text-center">
          {t('appName')}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-base text-center">{t('homeSubtitle')}</p>
      </div>

      {/* ── Stats mini-bar (if any completions) ── */}
      {totalCompletions > 0 && (
        <div className="w-full max-w-sm mb-4">
          <div className="flex items-center justify-between px-4 py-2 rounded-xl
                          bg-gold-50 dark:bg-gold-900/20 border border-gold-200 dark:border-gold-700">
            <div className="flex items-center gap-2 text-sm font-semibold text-gold-700 dark:text-gold-300">
              <span>🔥</span>
              <span>{streak} {t('streak')}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-sm ${morningDone ? 'text-amber-500' : 'text-slate-400 dark:text-slate-500'}`}>
                🌅 {morningDone ? '✓' : '—'}
              </span>
              <span className={`text-sm ${eveningDone ? 'text-blue-500' : 'text-slate-400 dark:text-slate-500'}`}>
                🌙 {eveningDone ? '✓' : '—'}
              </span>
              <span className={`text-sm ${otherDone ? 'text-green-500' : 'text-slate-400 dark:text-slate-500'}`}>
                📿 {otherDone ? '✓' : '—'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ── Cards ── */}
      <div className="w-full max-w-sm space-y-4 mb-8">

        {/* Morning */}
        <button
          id="morning-adhkar-btn"
          onClick={() => navigate('/adhkar/morning')}
          className={`w-full glass-card rounded-3xl p-5 flex items-center gap-4
                     hover:border-gold-400 dark:hover:border-gold-500 border-2
                     transition-all duration-200 hover:shadow-xl group active:scale-95
                     ${morningDone ? 'border-green-400 dark:border-green-500' : 'border-transparent'}`}
        >
          <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-amber-500" fill="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="5"/>
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
            </svg>
          </div>
          <div className="flex-1 text-end rtl:text-start">
            <p className="font-bold text-lg text-slate-800 dark:text-slate-100">{t('morningAdhkar')}</p>
            <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">{t('morningDesc')}</p>
            {morningDone && (
              <p className="text-xs text-green-500 dark:text-green-400 font-semibold mt-1">{t('completed')}</p>
            )}
          </div>
          <svg xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-slate-400 group-hover:text-gold-500 transition-colors rtl:rotate-180"
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
          </svg>
        </button>

        {/* Evening */}
        <button
          id="evening-adhkar-btn"
          onClick={() => navigate('/adhkar/evening')}
          className={`w-full glass-card rounded-3xl p-5 flex items-center gap-4
                     hover:border-gold-400 dark:hover:border-gold-500 border-2
                     transition-all duration-200 hover:shadow-xl group active:scale-95
                     ${eveningDone ? 'border-green-400 dark:border-green-500' : 'border-transparent'}`}
        >
          <div className="w-14 h-14 rounded-2xl bg-navy-100 dark:bg-navy-700 flex items-center justify-center shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-navy-500 dark:text-blue-300" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          </div>
          <div className="flex-1 text-end rtl:text-start">
            <p className="font-bold text-lg text-slate-800 dark:text-slate-100">{t('eveningAdhkar')}</p>
            <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">{t('eveningDesc')}</p>
            {eveningDone && (
              <p className="text-xs text-green-500 dark:text-green-400 font-semibold mt-1">{t('completed')}</p>
            )}
          </div>
          <svg xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-slate-400 group-hover:text-gold-500 transition-colors rtl:rotate-180"
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
          </svg>
        </button>

        {/* Other */}
        <button
          id="other-adhkar-btn"
          onClick={() => navigate('/adhkar/other')}
          className={`w-full glass-card rounded-3xl p-5 flex items-center gap-4
                     hover:border-gold-400 dark:hover:border-gold-500 border-2
                     transition-all duration-200 hover:shadow-xl group active:scale-95
                     ${otherDone ? 'border-green-400 dark:border-green-500' : 'border-transparent'}`}
        >
          <div className="w-14 h-14 rounded-2xl bg-green-100 dark:bg-green-900/40 flex items-center justify-center shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.168 18.477 17.682 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
            </svg>
          </div>
          <div className="flex-1 text-end rtl:text-start">
            <p className="font-bold text-lg text-slate-800 dark:text-slate-100">{t('otherAdhkar')}</p>
            <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">{t('otherDesc')}</p>
            {otherDone && (
              <p className="text-xs text-green-500 dark:text-green-400 font-semibold mt-1">{t('completed')}</p>
            )}
          </div>
          <svg xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-slate-400 group-hover:text-gold-500 transition-colors rtl:rotate-180"
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
          </svg>
        </button>
      </div>

      {/* ── Action buttons ── */}
      <div className="w-full max-w-sm flex gap-3">
        {/* ── Rankings button ── */}
        <button
          id="rankings-btn"
          onClick={() => navigate('/rankings')}
          className="btn-outline flex-1 flex items-center justify-center gap-2"
        >
          🏆 {t('rankingsBtn')}
        </button>

        {/* {currentUser && (
          <button
            id="add-dhikr-home-btn"
            onClick={() => setShowAdd(true)}
            className="btn-gold flex-1 flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/>
            </svg>
            {t('addDhikr')}
          </button>
        )} */}
        <button
          id="manage-btn"
          onClick={() => navigate(currentUser ? '/admin' : '/login')}
          className={`${currentUser ? 'btn-outline flex-1' : 'btn-outline w-full'} flex items-center justify-center gap-2`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
          {t('manage')}
        </button>
      </div>

      <div className='w-full max-w-sm mt-2 text-center'>
        <span>{t('made')} </span>
      </div>

      {/* ── Add Modal ── */}
      {showAdd && <AddDhikrModal onClose={() => setShowAdd(false)} />}
    </div>
  );
};

export default HomePage;
