// src/components/CompletionModal.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCompletion } from '../context/CompletionContext';
import { useLang }   from '../context/LanguageContext';

const CompletionModal = () => {
  const navigate = useNavigate();
  const { closeCompletion, completedCategory, userName, deviceLabel, userId, fetchTodayRankings, todayRankings } = useCompletion();
  const { t, isRTL } = useLang();
  const [showPeers, setShowPeers] = useState(false);

  useEffect(() => {
    if (completedCategory) {
      fetchTodayRankings();
    }
  }, [completedCategory, fetchTodayRankings]);

  if (!completedCategory) return null;

  const isMorning = completedCategory === 'morning';
  const isEvening = completedCategory === 'evening';
  const isOther   = completedCategory === 'other';
  const emoji = isMorning ? '🌅' : isEvening ? '🌙' : '📿';
  const categoryLabel = isMorning ? t('morningAdhkar') : isEvening ? t('eveningAdhkar') : t('otherAdhkar');

  // Congratulatory messages
  const congratsMessages = isMorning
    ? [
      t('congratsMorning1'),
      t('congratsMorning2'),
      t('congratsMorning3'),
    ]
    : isEvening
    ? [
      t('congratsEvening1'),
      t('congratsEvening2'),
      t('congratsEvening3'),
    ]
    : [
      t('congratsOther1'),
      t('congratsOther2'),
      t('congratsOther3'),
    ];

  const randomMsg = congratsMessages[Math.floor(Math.random() * congratsMessages.length)];

  // Find how many peers completed today
  const peerCount = todayRankings.filter(r => r.userId !== userId).length;
  const myRank = todayRankings.findIndex(r => r.userId === userId) + 1;

  const displayName = userName || deviceLabel;

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* ── Confetti overlay ── */}
      <div className="confetti-container">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="confetti-piece"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              backgroundColor: ['#f59e0b','#3b82f6','#10b981','#ef4444','#8b5cf6','#f97316'][i % 6],
            }}
          />
        ))}
      </div>

      {/* ── Backdrop ── */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeCompletion} />

      {/* ── Modal card ── */}
      <div className="relative w-full max-w-sm animate-scale-in">
        <div className="glass-card rounded-3xl p-6 text-center border-2 border-gold-400 dark:border-gold-500 shadow-2xl">
          {/* ── Emoji ── */}
          <div className="text-6xl mb-3 animate-bounce-slow">{emoji}</div>

          {/* ── Category label ── */}
          <p className="text-gold-600 dark:text-gold-400 font-bold text-sm uppercase tracking-widest mb-2">
            {categoryLabel}
          </p>

          {/* ── Congratulatory message ── */}
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 leading-relaxed">
            {randomMsg}
          </h2>

          {/* ── User name display ── */}
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
            {t('completedAs')} <span className="font-semibold text-gold-600 dark:text-gold-400">{displayName}</span>
          </p>

          {/* ── Stats ── */}
          <div className="flex justify-center gap-4 mb-4">
            <div className="flex flex-col items-center px-4 py-2 rounded-xl bg-gold-50 dark:bg-gold-900/30">
              <span className="text-2xl font-bold text-gold-600 dark:text-gold-400">{myRank || '—'}</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">{t('yourRank')}</span>
            </div>
            <div className="flex flex-col items-center px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-900/30">
              <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">{peerCount}</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">{t('peersToday')}</span>
            </div>
          </div>

          {/* ── Name prompt (if no name set) ── */}
          {!userName && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700">
              <p className="text-sm text-amber-700 dark:text-amber-300 mb-2">{t('addNamePrompt')}</p>
              <button
                onClick={() => { closeCompletion(); navigate('/rankings'); }}
                className="btn-gold text-sm px-4 py-2"
              >
                {t('addNameBtn')}
              </button>
            </div>
          )}

          {/* ── Peer results toggle ── */}
          {todayRankings.length > 0 && (
            <div className="mb-4">
              <button
                onClick={() => setShowPeers(!showPeers)}
                className="text-sm text-gold-600 dark:text-gold-400 font-semibold hover:underline"
              >
                {showPeers ? t('hidePeers') : t('showPeers')}
              </button>

              {showPeers && (
                <div className="mt-3 space-y-2 max-h-40 overflow-y-auto">
                  {todayRankings.map((r, i) => (
                    <div
                      key={r.id || i}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm
                        ${r.userId === userId
                          ? 'bg-gold-100 dark:bg-gold-900/40 border border-gold-300 dark:border-gold-600'
                          : 'bg-slate-50 dark:bg-navy-800/60'}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gold-600 dark:text-gold-400">{i + 1}</span>
                        <span className={r.userId === userId ? 'font-semibold text-gold-700 dark:text-gold-300' : 'text-slate-600 dark:text-slate-300'}>
                          {r.userName || r.deviceLabel || 'User'}
                        </span>
                        {r.userId === userId && <span className="text-xs text-gold-500">({t('you')})</span>}
                      </div>
                      <span className="text-xs text-slate-400 dark:text-slate-500">
                        {r.category === 'morning' ? '🌅' : r.category === 'evening' ? '🌙' : '📿'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── Action buttons ── */}
          <div className="flex gap-3 mt-2">
            <button
              onClick={() => { closeCompletion(); navigate('/rankings'); }}
              className="btn-outline flex-1 text-sm"
            >
              {t('viewRankings')}
            </button>
            <button
              onClick={() => { closeCompletion(); navigate('/'); }}
              className="btn-gold flex-1 text-sm"
            >
              {t('backHome')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompletionModal;