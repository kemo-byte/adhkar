// src/components/UserNameModal.js
import React, { useState } from 'react';
import { useCompletion } from '../context/CompletionContext';
import { useLang }   from '../context/LanguageContext';

const UserNameModal = ({ onClose }) => {
  const { updateUserName, userName, deviceLabel } = useCompletion();
  const { t, isRTL } = useLang();
  const [name, setName] = useState(userName || '');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError(t('errorNameRequired'));
      return;
    }
    if (trimmed.length < 2) {
      setError(t('errorNameShort'));
      return;
    }
    updateUserName(trimmed);
    onClose();
  };

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* ── Backdrop ── */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* ── Modal card ── */}
      <div className="relative w-full max-w-sm animate-scale-in">
        <div className="glass-card rounded-3xl p-6 border-2 border-gold-400 dark:border-gold-500 shadow-2xl">
          {/* ── Icon ── */}
          <div className="text-center mb-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-gold-100 dark:bg-gold-900/40
                            flex items-center justify-center mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
            </div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-1">
              {t('setYourName')}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {t('nameExplanation')}
            </p>
          </div>

          {/* ── Form ── */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); setError(''); }}
                placeholder={t('enterYourName')}
                maxLength={30}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-navy-600
                           bg-white dark:bg-navy-800 text-slate-800 dark:text-slate-100
                           focus:border-gold-400 dark:focus:border-gold-500 focus:outline-none
                           transition-all text-center font-semibold"
                autoFocus
              />
              {error && (
                <p className="text-red-500 text-xs mt-1 text-center">{error}</p>
              )}
            </div>

            {/* ── Device info ── */}
            <p className="text-xs text-slate-400 dark:text-slate-500 text-center">
              {t('deviceInfo')} <span className="font-semibold">{deviceLabel}</span>
            </p>

            {/* ── Buttons ── */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="btn-outline flex-1 text-sm"
              >
                {t('cancel')}
              </button>
              <button
                type="submit"
                className="btn-gold flex-1 text-sm"
              >
                {t('saveName')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserNameModal;