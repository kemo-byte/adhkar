// src/pages/AdminPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdhkar } from '../context/AdhkarContext';
import { useAuth }   from '../context/AuthContext';
import { useLang }   from '../context/LanguageContext';
import AddDhikrModal from '../components/AddDhikrModal';
import ThemeToggle    from '../components/ThemeToggle';
import LanguageToggle from '../components/LanguageToggle';

const CATEGORY_TAG_STYLES = {
  morning: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  evening: 'bg-blue-100  text-blue-700  dark:bg-blue-900/40  dark:text-blue-300',
  both:    'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  other:   'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
};

const FILTER_OPTIONS = ['all', 'morning', 'evening', 'both', 'other'];

const AdminPage = () => {
  const navigate                         = useNavigate();
  const { adhkar, deleteDhikr, loading } = useAdhkar();
  const { logout, currentUser }          = useAuth();
  const { t, isRTL }                    = useLang();

  const [editItem,    setEditItem]    = useState(null);
  const [showAdd,     setShowAdd]     = useState(false);
  const [filter,      setFilter]      = useState('all');
  const [deleteId,    setDeleteId]    = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = adhkar
    .filter(d => filter === 'all' || d.category === filter)
    .filter(d => !searchQuery || d.text?.includes(searchQuery) || d.textEn?.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleDelete = async id => {
    await deleteDhikr(id);
    setDeleteId(null);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const categoryLabel = cat => {
    if (cat === 'morning') return t('filterMorning');
    if (cat === 'evening') return t('filterEvening');
    if (cat === 'both')    return t('filterBoth');
    if (cat === 'other')   return t('filterOther');
    return cat;
  };

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className="min-h-screen bg-gradient-to-b from-slate-100 to-blue-50
                 dark:from-navy-900 dark:to-navy-800 flex flex-col animate-fade-in"
    >

      {/* ── Header ── */}
      <div className="sticky top-0 z-30 glass-card border-b border-slate-200 dark:border-navy-700
                      px-5 py-4 flex items-center justify-between">
        <button
          id="admin-back-btn"
          onClick={() => navigate('/')}
          className="w-9 h-9 flex items-center justify-center rounded-full
                     bg-slate-100 dark:bg-navy-700 hover:bg-slate-200 dark:hover:bg-navy-600 transition"
          aria-label={t('back')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-slate-700 dark:text-slate-200 rtl:rotate-180"
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
          </svg>
        </button>

        <div className="flex flex-col items-center">
          <h1 className="text-lg font-bold text-slate-800 dark:text-slate-100">{t('manageAdhkar')}</h1>
          {currentUser?.displayName && (
            <p className="text-xs text-slate-500 dark:text-slate-400">{currentUser.displayName}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <button
            id="logout-btn"
            onClick={handleLogout}
            className="w-9 h-9 flex items-center justify-center rounded-full
                       bg-red-50 dark:bg-red-900/30 hover:bg-red-100 dark:hover:bg-red-900/50 transition"
            aria-label={t('logout')}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-red-500" fill="none"
              viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="flex-1 px-5 py-4 space-y-4 max-w-xl mx-auto w-full">

        {/* ── Search ── */}
        <div className="relative">
          <input
            id="search-input"
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            dir="rtl"
            className="w-full pl-4 pr-10 py-3 rounded-2xl border border-slate-200 dark:border-navy-600
                       bg-white dark:bg-navy-800 text-slate-800 dark:text-slate-100
                       focus:outline-none focus:ring-2 focus:ring-gold-400 transition text-sm arabic-text"
          />
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </div>

        {/* ── Filter pills ── */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {FILTER_OPTIONS.map(f => (
            <button
              key={f}
              id={`filter-${f}-btn`}
              onClick={() => setFilter(f)}
              className={`
                shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold border transition-all
                ${filter === f
                  ? 'bg-gold-500 border-gold-500 text-white'
                  : 'bg-white dark:bg-navy-800 border-slate-200 dark:border-navy-600 text-slate-600 dark:text-slate-300 hover:border-gold-400'}
              `}
            >
              {f === 'all' ? t('filterAll')
                : f === 'morning' ? t('filterMorning')
                : f === 'evening' ? t('filterEvening')
                : f === 'both' ? t('filterBoth')
                : t('filterOther')}
            </button>
          ))}
        </div>

        {/* ── Stats ── */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: t('total'),   value: adhkar.length, icon: '📿' },
            { label: t('morning'), value: adhkar.filter(d => d.category === 'morning' || d.category === 'both').length, icon: '☀️' },
            { label: t('evening'), value: adhkar.filter(d => d.category === 'evening' || d.category === 'both').length, icon: '🌙' },
            { label: t('other'),   value: adhkar.filter(d => d.category === 'other').length, icon: '📿' },
          ].map(s => (
            <div key={s.label} className="glass-card rounded-2xl p-3 text-center">
              <p className="text-xl mb-0.5">{s.icon}</p>
              <p className="text-2xl font-bold text-gold-600 dark:text-gold-400">{s.value}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
            </div>
          ))}
        </div>

        {/* ── List ── */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"/>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-400 dark:text-navy-500">
            <p className="text-5xl mb-3">📭</p>
            <p className="text-sm">{t('noResults')}</p>
          </div>
        ) : (
          <div className="space-y-3 pb-24">
            {filtered.map(dhikr => (
              <div
                key={dhikr.id}
                className="glass-card rounded-2xl p-4 flex flex-col gap-3 animate-fade-in"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <p className="arabic-text text-base text-slate-800 dark:text-slate-100 leading-loose text-end">
                      {dhikr.text}
                    </p>
                    {dhikr.textEn && (
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 text-start" dir="ltr">
                        🇬🇧 {dhikr.textEn}
                      </p>
                    )}
                  </div>
                  <button
                    id={`delete-${dhikr.id}-btn`}
                    onClick={() => setDeleteId(dhikr.id)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg
                               text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 transition shrink-0"
                    aria-label={t('delete')}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none"
                      viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                    </svg>
                  </button>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {/* Count tag */}
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-gold-100 text-gold-700 dark:bg-gold-900/30 dark:text-gold-400">
                    x{dhikr.count}
                  </span>
                  {/* Category tag */}
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${CATEGORY_TAG_STYLES[dhikr.category] || ''}`}>
                    {categoryLabel(dhikr.category)}
                  </span>
                  {/* Edit button */}
                  <button
                    id={`edit-${dhikr.id}-btn`}
                    onClick={() => setEditItem(dhikr)}
                    className="ms-auto px-3 py-1 rounded-full text-xs font-semibold border border-gold-300 dark:border-gold-700
                               text-gold-700 dark:text-gold-400 hover:bg-gold-50 dark:hover:bg-gold-900/20 transition"
                  >
                    {t('edit')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── FAB: Add ── */}
      <button
        id="fab-add-btn"
        onClick={() => setShowAdd(true)}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 btn-gold flex items-center gap-2 px-6 shadow-xl z-30"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/>
        </svg>
        {t('addNewDhikr')}
      </button>

      {/* ── Add / Edit Modal ── */}
      {(showAdd || editItem) && (
        <AddDhikrModal
          editItem={editItem}
          onClose={() => { setShowAdd(false); setEditItem(null); }}
        />
      )}

      {/* ── Delete Confirm Dialog ── */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in px-6">
          <div className="glass-card rounded-3xl p-6 w-full max-w-xs text-center animate-scale-in">
            <div className="text-4xl mb-3">🗑️</div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">{t('confirmDelete')}</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-5">
              {t('confirmDeleteMsg')}
            </p>
            <div className="flex gap-3">
              <button
                id="cancel-delete-btn"
                onClick={() => setDeleteId(null)}
                className="flex-1 btn-outline text-sm py-2.5"
              >
                {t('cancel')}
              </button>
              <button
                id="confirm-delete-btn"
                onClick={() => handleDelete(deleteId)}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-2xl py-2.5 text-sm transition active:scale-95"
              >
                {t('delete')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
