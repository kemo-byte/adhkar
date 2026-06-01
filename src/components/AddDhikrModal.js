// src/components/AddDhikrModal.js
import React, { useState } from 'react';
import { useAdhkar } from '../context/AdhkarContext';
import { useLang }   from '../context/LanguageContext';

const AddDhikrModal = ({ onClose, editItem = null }) => {
  const { addDhikr, updateDhikr } = useAdhkar();
  const { t, isRTL }              = useLang();
  const isEdit = !!editItem;

  const [text,     setText]     = useState(editItem?.text     || '');
  const [textEn,   setTextEn]   = useState(editItem?.textEn   || '');
  const [count,    setCount]    = useState(editItem?.count    || 1);
  const [category, setCategory] = useState(editItem?.category || 'morning');
  const [saving,   setSaving]   = useState(false);
  const [error,    setError]    = useState('');

  const CATEGORIES = [
    { value: 'morning', label: t('morningLabel') },
    { value: 'evening', label: t('eveningLabel') },
    { value: 'both',    label: t('bothLabel')    },
    { value: 'other',   label: t('otherLabel')   },
  ];

  const handleSubmit = async e => {
    e.preventDefault();
    if (!text.trim()) { setError(t('errorText')); return; }
    setSaving(true);
    try {
      const data = {
        text: text.trim(),
        textEn: textEn.trim() || '',
        count: Number(count),
        category,
      };
      // Don't store empty textEn in Firestore
      if (!data.textEn) delete data.textEn;

      if (isEdit) {
        await updateDhikr(editItem.id, data);
      } else {
        await addDhikr(data);
      }
      onClose();
    } catch (err) {
      setError(t('errorSave'));
    } finally {
      setSaving(false);
    }
  };

  // Backdrop click closes modal
  const handleBackdrop = e => { if (e.target === e.currentTarget) onClose(); };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center
                 bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={handleBackdrop}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="w-full max-w-sm bg-white dark:bg-navy-800 rounded-t-3xl sm:rounded-3xl
                      shadow-2xl p-6 animate-slide-up">

        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
            {isEdit ? t('editDhikr') : t('addDhikrTitle')}
          </h2>
          <button
            id="modal-close-btn"
            onClick={onClose}
            aria-label={t('close')}
            className="w-8 h-8 flex items-center justify-center rounded-full
                       bg-slate-100 dark:bg-navy-700 hover:bg-slate-200 dark:hover:bg-navy-600 transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-slate-600 dark:text-slate-300"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Arabic text */}
          <div>
            <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
              {t('arabicText')} <span className="text-red-400">*</span>
            </label>
            <textarea
              id="dhikr-text-input"
              rows={4}
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="أدخل الذكر هنا..."
              dir="rtl"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-navy-600
                         bg-slate-50 dark:bg-navy-900 text-slate-800 dark:text-slate-100
                         arabic-text text-lg resize-none
                         focus:outline-none focus:ring-2 focus:ring-gold-400 transition"
            />
          </div>

          {/* English text (optional) */}
          <div>
            <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
              {t('englishText')} <span className="text-xs text-slate-400 dark:text-slate-500 font-normal">{t('optionalLabel')}</span>
            </label>
            <textarea
              id="dhikr-texten-input"
              rows={3}
              value={textEn}
              onChange={e => setTextEn(e.target.value)}
              placeholder="Enter English translation..."
              dir="ltr"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-navy-600
                         bg-slate-50 dark:bg-navy-900 text-slate-800 dark:text-slate-100
                         text-base resize-none
                         focus:outline-none focus:ring-2 focus:ring-gold-400 transition"
            />
          </div>

          {/* Count */}
          <div>
            <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
              {t('repeatCount')}
            </label>
            <input
              id="dhikr-count-input"
              type="number"
              min={1}
              max={1000}
              value={count}
              onChange={e => setCount(e.target.value)}
              dir="ltr"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-navy-600
                         bg-slate-50 dark:bg-navy-900 text-slate-800 dark:text-slate-100
                         focus:outline-none focus:ring-2 focus:ring-gold-400 transition"
            />
          </div>

          {/* Category toggle */}
          <div>
            <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
              {t('time')}
            </label>
            <div className="flex gap-2">
              {CATEGORIES.map(c => (
                <button
                  key={c.value}
                  type="button"
                  id={`category-${c.value}-btn`}
                  onClick={() => setCategory(c.value)}
                  className={`
                    flex-1 py-2.5 rounded-2xl text-sm font-semibold border-2 transition-all duration-200
                    ${category === c.value
                      ? 'bg-gold-500 border-gold-500 text-white shadow-md'
                      : 'bg-white dark:bg-navy-800 border-slate-200 dark:border-navy-600 text-slate-700 dark:text-slate-300 hover:border-gold-300'}
                  `}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          <button
            id="save-dhikr-btn"
            type="submit"
            disabled={saving}
            className="btn-gold w-full flex items-center justify-center gap-2"
          >
            {saving
              ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"/>
              : isEdit ? t('saveChanges') : t('addDhikrBtn')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddDhikrModal;
