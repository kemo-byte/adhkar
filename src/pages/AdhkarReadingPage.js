// src/pages/AdhkarReadingPage.js
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAdhkar }      from '../context/AdhkarContext';
import { useLang }        from '../context/LanguageContext';
import { useCompletion }  from '../context/CompletionContext';
import CompletionModal   from '../components/CompletionModal';

const AdhkarReadingPage = () => {
  const { category } = useParams();          // 'morning' | 'evening'
  const navigate     = useNavigate();
  const { getByCategory, loading } = useAdhkar();
  const { t, isRTL, lang } = useLang();
  const { recordCompletion, isCompletedToday, showCompletion } = useCompletion();

  const adhkar    = getByCategory(category);
  const total     = adhkar.length;

  const [index,   setIndex]   = useState(0);
  const [counter, setCounter] = useState(0);
  const [animDir, setAnimDir] = useState('');
  const [allDone, setAllDone] = useState(false);

  const touchStartX = useRef(null);
  const cardRef     = useRef(null);
  const clickAudio  = useRef(new Audio('/click/clear.wav'));

  const current = adhkar[index];

  // Reset counter when dhikr changes
  useEffect(() => { setCounter(0); }, [index]);

  const isOther = category === 'other';
  // Check if already completed today (not for "other" — no ranking)
  const alreadyCompleted = !isOther && isCompletedToday(category);

  // ── Navigation ────────────────────────────────────────────
  const goNext = useCallback(() => {
    if (index < total - 1) {
      setAnimDir('left');
      setTimeout(() => { setIndex(i => i + 1); setAnimDir(''); }, 200);
    }
  }, [index, total]);

  const goPrev = useCallback(() => {
    if (index > 0) {
      setAnimDir('right');
      setTimeout(() => { setIndex(i => i - 1); setAnimDir(''); }, 200);
    }
  }, [index]);

  // ── Swipe support ─────────────────────────────────────────
  const onTouchStart = e => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd   = e => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) {
      dx < 0 ? goNext() : goPrev();
    }
    touchStartX.current = null;
  };

  // ── Counter tap ───────────────────────────────────────────
  const handleCounterTap = () => {
    if (current && counter < current.count) {
      clickAudio.current.currentTime = 0;
      clickAudio.current.play();
      setCounter(c => c + 1);
    }
  };

  // ── Finish / Complete ─────────────────────────────────────
  const handleFinish = () => {
    recordCompletion(category);
  };

  // ── Auto-detect completion of last dhikr ──────────────────
  useEffect(() => {
    if (
      !isOther &&
      total > 0 &&
      index === total - 1 &&
      current &&
      counter >= current.count &&
      !allDone &&
      !alreadyCompleted
    ) {
      setAllDone(true);
    }
  }, [index, counter, total, current, allDone, alreadyCompleted, isOther]);

  const progress = total > 0 ? ((index + 1) / total) * 100 : 0;

  const categoryLabels = {
    morning: { label: t('morningAdhkar'), desc: t('morningDesc') },
    evening: { label: t('eveningAdhkar'), desc: t('eveningDesc') },
    other:   { label: t('otherAdhkar'),   desc: t('otherDesc')   },
  };
  const label = categoryLabels[category] || { label: t('otherAdhkar'), desc: '' };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-navy-900">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"/>
          <p className="text-slate-500 dark:text-slate-400">{t('loading')}</p>
        </div>
      </div>
    );
  }

  if (!total) {
    return (
      <div
        dir={isRTL ? 'rtl' : 'ltr'}
        className="min-h-screen flex flex-col items-center justify-center gap-4 px-6
                   bg-gradient-to-b from-slate-100 to-blue-50 dark:from-navy-900 dark:to-navy-800"
      >
        <p className="text-2xl arabic-text text-slate-600 dark:text-slate-300 text-center">
          {t('noAdhkar')}
        </p>
        <button onClick={() => navigate('/')} className="btn-gold">{t('backHome')}</button>
      </div>
    );
  }

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-gradient-to-b from-slate-100 to-blue-50
                 dark:from-navy-900 dark:to-navy-800 select-none"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* ── Top bar ── */}
      <div className="flex items-center justify-between px-5 pt-6 pb-3">
        <button
          id="back-btn"
          onClick={() => navigate('/')}
          className="w-10 h-10 flex items-center justify-center rounded-full
                     bg-white/60 dark:bg-navy-700/60 shadow-sm hover:bg-white dark:hover:bg-navy-600
                     transition-all"
          aria-label={t('back')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-slate-700 dark:text-slate-200 rtl:rotate-180"
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
          </svg>
        </button>

        <span className="text-slate-600 dark:text-slate-300 font-semibold text-base tracking-wide">
          {index + 1} / {total}
        </span>

        {/* ── Already completed badge ── */}
        {alreadyCompleted && (
          <span className="text-gold-500 text-sm font-semibold">✓</span>
        )}
        {!alreadyCompleted && <div className="w-10"/>}
      </div>

      {/* ── Progress bar ── */}
      <div className="px-5 mb-1">
        <div className="h-1 w-full bg-slate-200 dark:bg-navy-700 rounded-full overflow-hidden">
          <div className="progress-bar" style={{ width: `${progress}%` }}/>
        </div>
      </div>

      {/* ── Category label ── */}
      <div className="text-center mt-2">
        <p className="text-xs text-gold-600 dark:text-gold-400 font-semibold uppercase tracking-widest">
          {label.label}
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{label.desc}</p>
        {alreadyCompleted && (
          <p className="text-xs text-green-500 dark:text-green-400 font-semibold mt-1">
            {t('completed')} — {t('viewRankings')}
          </p>
        )}
      </div>

      {/* ── Dhikr card ── */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div
          ref={cardRef}
          style={{
            opacity:    animDir ? 0 : 1,
            transform:  animDir === 'left'  ? 'translateX(-40px)' :
                        animDir === 'right' ? 'translateX(40px)'  : 'translateX(0)',
            transition: 'opacity 0.2s ease, transform 0.2s ease',
          }}
          className="w-full max-w-sm text-center"
        >
          {/* ── Arabic text (always shown) ── */}
          <p className="arabic-text text-2xl leading-loose text-slate-800 dark:text-slate-100 mb-4">
            {current?.text}
          </p>

          {/* ── English translation (shown when lang=en and textEn exists) ── */}
          {lang === 'en' && current?.textEn && (
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300 mb-4 text-center"
               dir="ltr">
              {current.textEn}
            </p>
          )}

          {/* Counter badge — tap to count */}
          <button
            id="counter-tap-btn"
            onClick={handleCounterTap}
            aria-label={t('tapToCount')}
            className={`
              inline-flex flex-col items-center gap-1 px-8 py-3 rounded-2xl
              border-2 transition-all duration-200 active:scale-95
              ${counter >= (current?.count || 1)
                ? 'bg-gold-500 border-gold-500 text-white shadow-lg shadow-gold-200 dark:shadow-gold-900/30'
                : 'bg-white/70 dark:bg-navy-700/70 border-gold-300 dark:border-gold-700 text-gold-700 dark:text-gold-300'}
            `}
          >
            <span className="text-2xl font-bold">{counter} / {current?.count}</span>
            <span className="text-xs opacity-70">
              {counter >= (current?.count || 1) ? t('completed') : t('tapToCount')}
            </span>
          </button>
        </div>
      </div>

      {/* ── Bottom navigation ── */}
      <div className="px-5 pb-8 pt-4 flex items-center justify-between gap-3">
        <button
          id="prev-btn"
          onClick={goPrev}
          disabled={index === 0}
          className={`
            flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold text-sm
            border-2 transition-all duration-200 active:scale-95
            ${index === 0
              ? 'border-slate-200 dark:border-navy-700 text-slate-300 dark:text-navy-600 cursor-not-allowed'
              : 'border-slate-300 dark:border-navy-600 text-slate-700 dark:text-slate-200 hover:border-gold-400'}
          `}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
          </svg>
          {t('previous')}
        </button>

        {/* ── Finish button (when all dhikr counted on last card) ── */}
        {allDone && !alreadyCompleted ? (
          <button
            id="finish-btn"
            onClick={handleFinish}
            className="btn-gold flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold text-sm animate-pulse-gold"
          >
            {t('finishBtn')} 🎉
          </button>
        ) : (
          /* Swipe hint */
          <div className="flex flex-col items-center text-slate-400 dark:text-navy-500 text-xs swipe-hint">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mb-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/>
            </svg>
            {t('swipe')}
          </div>
        )}

        <button
          id="next-btn"
          onClick={goNext}
          disabled={index === total - 1}
          className={`
            flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold text-sm
            transition-all duration-200 active:scale-95
            ${index === total - 1
              ? 'bg-slate-200 dark:bg-navy-700 text-slate-400 dark:text-navy-500 cursor-not-allowed'
              : 'btn-gold'}
          `}
        >
          {t('next')}
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
          </svg>
        </button>
      </div>

      {/* ── Completion celebration modal ── */}
      {showCompletion && !isOther && <CompletionModal />}
    </div>
  );
};

export default AdhkarReadingPage;
