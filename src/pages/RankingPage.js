// src/pages/RankingPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCompletion } from '../context/CompletionContext';
import { useAdhkar }    from '../context/AdhkarContext';
import { useLang }   from '../context/LanguageContext';
import ThemeToggle   from '../components/ThemeToggle';
import LanguageToggle from '../components/LanguageToggle';
import UserNameModal  from '../components/UserNameModal';

const RankingPage = () => {
  const navigate = useNavigate();
  const {
    rankings, todayRankings, fetchRankings, fetchTodayRankings,
    loadingRankings, userId, userName, deviceLabel,
    getStreak, getTotalCompletions, isCompletedToday, offline, pendingOps,
  } = useCompletion();
  const { offline: adhkarOffline, pendingOps: adhkarPending } = useAdhkar();
  const { t, isRTL } = useLang();
  const [tab, setTab] = useState('today'); // 'today' | 'alltime'
  const [showNameModal, setShowNameModal] = useState(false);

  useEffect(() => {
    if (tab === 'today') fetchTodayRankings();
    else fetchRankings();
  }, [tab, fetchTodayRankings, fetchRankings]);

  const streak = getStreak();
  const total  = getTotalCompletions();
  const morningDone = isCompletedToday('morning');
  const eveningDone = isCompletedToday('evening');
  const displayName = userName || deviceLabel;

  // Find my position in all-time rankings
  const myAllTimeRank = rankings.findIndex(r => r.userId === userId) + 1;

  // ── Medal colors ──
  const getMedal = (rank) => {
    if (rank === 1) return { emoji: '🥇', color: 'text-yellow-500' };
    if (rank === 2) return { emoji: '🥈', color: 'text-gray-400' };
    if (rank === 3) return { emoji: '🥉', color: 'text-orange-500' };
    return { emoji: `#${rank}`, color: 'text-slate-500 dark:text-slate-400' };
  };

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className="min-h-screen bg-gradient-to-b from-slate-100 to-blue-50 dark:from-navy-900 dark:to-navy-800
                 flex flex-col items-center px-6 py-8 animate-fade-in"
    >
      {/* ── Offline / Sync banner ── */}
      {(offline || adhkarOffline) && (
        <div className="w-full max-w-sm mb-3 px-4 py-2 rounded-2xl bg-amber-50 dark:bg-amber-900/30
                        border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300
                        text-sm font-medium flex items-center gap-2 animate-fade-in">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636a9 9 0 010 12.728m-2.829-2.829a5 5 0 000-7.07m-4.243 4.243L3 3"/>
          </svg>
          {t('offline')}
        </div>
      )}
      {!(offline || adhkarOffline) && (pendingOps > 0 || adhkarPending > 0) && (
        <div className="w-full max-w-sm mb-3 px-4 py-2 rounded-2xl bg-blue-50 dark:bg-blue-900/30
                        border border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300
                        text-sm font-medium flex items-center gap-2 animate-fade-in">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 shrink-0 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H3m1 0a8 8 0 0115 0m-1 0h.542a8 8 0 01-15 0m15 0V4"/>
          </svg>
          {t('syncPending', { count: pendingOps + adhkarPending })}
        </div>
      )}

      {/* ── Header ── */}
      <div className="w-full max-w-sm flex justify-between items-center mb-4">
        <LanguageToggle />
        <ThemeToggle />
      </div>

      {/* ── Title ── */}
      <div className="w-full max-w-sm mb-5">
        <div className="flex items-center justify-between">
          <button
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
          <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">
            🏆 {t('rankingsTitle')}
          </h1>
          <div className="w-10" /> {/* spacer */}
        </div>
      </div>

      {/* ── My Stats Card ── */}
      <div className="w-full max-w-sm mb-5">
        <div className="glass-card rounded-3xl p-5 border-2 border-gold-300 dark:border-gold-600">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gold-100 dark:bg-gold-900/40
                              flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
              </div>
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-100">{displayName}</p>
                <button
                  onClick={() => setShowNameModal(true)}
                  className="text-xs text-gold-600 dark:text-gold-400 hover:underline"
                >
                  {t('changeName')}
                </button>
              </div>
            </div>
            {myAllTimeRank > 0 && (
              <div className="flex flex-col items-center">
                <span className="text-2xl font-bold text-gold-600 dark:text-gold-400">{myAllTimeRank}</span>
                <span className="text-xs text-slate-400 dark:text-slate-500">{t('yourRank')}</span>
              </div>
            )}
          </div>

          {/* ── Stats grid ── */}
          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col items-center py-2 rounded-xl bg-gold-50 dark:bg-gold-900/20">
              <span className="text-xl font-bold text-gold-600 dark:text-gold-400">{total}</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">{t('totalDone')}</span>
            </div>
            <div className="flex flex-col items-center py-2 rounded-xl bg-blue-50 dark:bg-blue-900/20">
              <span className="text-xl font-bold text-blue-600 dark:text-blue-400">{streak}</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">{t('streak')}</span>
            </div>
            <div className="flex flex-col items-center py-2 rounded-xl bg-green-50 dark:bg-green-900/20">
              <span className="text-xl font-bold text-green-600 dark:text-green-400">
                {morningDone && eveningDone ? '✓' : (morningDone || eveningDone) ? '½' : '0'}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">{t('todayStatus')}</span>
            </div>
          </div>

          {/* ── Today's progress ── */}
          <div className="flex gap-2 mt-3">
            <div className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-semibold
              ${morningDone
                ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'
                : 'bg-slate-100 dark:bg-navy-800 text-slate-400 dark:text-slate-500'}`}>
              🌅 {morningDone ? '✓' : '—'}
            </div>
            <div className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-semibold
              ${eveningDone
                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                : 'bg-slate-100 dark:bg-navy-800 text-slate-400 dark:text-slate-500'}`}>
              🌙 {eveningDone ? '✓' : '—'}
            </div>
          </div>
        </div>
      </div>

      {/* ── Tab switcher ── */}
      <div className="w-full max-w-sm mb-4">
        <div className="flex gap-2">
          <button
            onClick={() => setTab('today')}
            className={`flex-1 py-2 rounded-xl font-semibold text-sm transition-all
              ${tab === 'today'
                ? 'bg-gold-500 text-white shadow-md'
                : 'bg-white/60 dark:bg-navy-700/60 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-navy-600'}`}
          >
            {t('todayTab')}
          </button>
          <button
            onClick={() => setTab('alltime')}
            className={`flex-1 py-2 rounded-xl font-semibold text-sm transition-all
              ${tab === 'alltime'
                ? 'bg-gold-500 text-white shadow-md'
                : 'bg-white/60 dark:bg-navy-700/60 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-navy-600'}`}
          >
            {t('allTimeTab')}
          </button>
        </div>
      </div>

      {/* ── Rankings list ── */}
      <div className="w-full max-w-sm">
        {loadingRankings && (
          <div className="flex items-center justify-center py-8">
            <div className="w-8 h-8 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"/>
          </div>
        )}

        {!loadingRankings && tab === 'today' && (
          todayRankings.length === 0
            ? (
              <div className="text-center py-8">
                <p className="text-4xl mb-2">🌙</p>
                <p className="text-slate-500 dark:text-slate-400">{t('noCompletionsToday')}</p>
                <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">{t('beTheFirst')}</p>
              </div>
            )
            : (
              <div className="space-y-2">
                {todayRankings.map((r, i) => {
                  const medal = getMedal(i + 1);
                  const isMe = r.userId === userId;
                  return (
                    <div
                      key={r.id || i}
                      className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all
                        ${isMe
                          ? 'glass-card border-2 border-gold-400 dark:border-gold-500 shadow-md'
                          : 'bg-white/60 dark:bg-navy-700/60 shadow-sm'}`}
                    >
                      {/* Rank */}
                      <span className={`text-lg font-bold ${medal.color}`}>
                        {medal.emoji}
                      </span>

                      {/* Name */}
                      <div className="flex-1">
                        <p className={`font-semibold ${isMe ? 'text-gold-700 dark:text-gold-300' : 'text-slate-700 dark:text-slate-200'}`}>
                          {r.userName || r.deviceLabel || 'User'}
                          {isMe && <span className="text-xs text-gold-500 ml-1">({t('you')})</span>}
                        </p>
                        <p className="text-xs text-slate-400 dark:text-slate-500">
                          {r.deviceLabel} • {r.category === 'morning' ? '🌅' : '🌙'}
                        </p>
                      </div>

                      {/* Badge */}
                      <span className={`px-2 py-1 rounded-lg text-xs font-semibold
                        ${r.category === 'morning'
                          ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'
                          : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'}`}>
                        {r.category === 'morning' ? t('morning') : t('evening')}
                      </span>
                    </div>
                  );
                })}
              </div>
            )
        )}

        {!loadingRankings && tab === 'alltime' && (
          rankings.length === 0
            ? (
              <div className="text-center py-8">
                <p className="text-4xl mb-2">🏆</p>
                <p className="text-slate-500 dark:text-slate-400">{t('noRankingsYet')}</p>
                <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">{t('completeAdhkarToRank')}</p>
              </div>
            )
            : (
              <div className="space-y-2">
                {rankings.map((r, i) => {
                  const medal = getMedal(i + 1);
                  const isMe = r.userId === userId;
                  return (
                    <div
                      key={r.userId}
                      className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all
                        ${isMe
                          ? 'glass-card border-2 border-gold-400 dark:border-gold-500 shadow-md'
                          : 'bg-white/60 dark:bg-navy-700/60 shadow-sm'}`}
                    >
                      {/* Rank */}
                      <span className={`text-lg font-bold ${medal.color}`}>
                        {medal.emoji}
                      </span>

                      {/* Name */}
                      <div className="flex-1">
                        <p className={`font-semibold ${isMe ? 'text-gold-700 dark:text-gold-300' : 'text-slate-700 dark:text-slate-200'}`}>
                          {r.userName || 'User'}
                          {isMe && <span className="text-xs text-gold-500 ml-1">({t('you')})</span>}
                        </p>
                        <p className="text-xs text-slate-400 dark:text-slate-500">
                          {r.deviceLabel} • 🌅 {r.morningCount} • 🌙 {r.eveningCount}
                        </p>
                      </div>

                      {/* Total */}
                      <div className="flex flex-col items-center">
                        <span className="text-lg font-bold text-gold-600 dark:text-gold-400">{r.total}</span>
                        <span className="text-xs text-slate-400 dark:text-slate-500">{t('totalDone')}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
        )}
      </div>

      {/* ── Name Modal ── */}
      {showNameModal && <UserNameModal onClose={() => setShowNameModal(false)} />}
    </div>
  );
};

export default RankingPage;