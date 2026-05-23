// src/pages/HomePage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';
import AddDhikrModal from '../components/AddDhikrModal';
import { useAdhkar } from '../context/AdhkarContext';

const HomePage = () => {
  const navigate = useNavigate();
  const { offline } = useAdhkar();
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-blue-50 dark:from-navy-900 dark:to-navy-800 flex flex-col items-center px-6 py-8 animate-fade-in">

      {/* ── Header ── */}
      <div className="w-full max-w-sm flex justify-between items-center mb-2">
        <div className="w-10" /> {/* spacer */}
        <ThemeToggle />
      </div>

      {/* ── Offline banner ── */}
      {offline && (
        <div className="w-full max-w-sm mb-3 px-4 py-2 bg-amber-100 dark:bg-amber-900/40 border border-amber-300 dark:border-amber-700 rounded-xl text-amber-800 dark:text-amber-200 text-sm text-center">
          📶 وضع بلا إنترنت — تُعرض البيانات المحفوظة
        </div>
      )}

      {/* ── Logo ── */}
      <div className="flex flex-col items-center mb-8 mt-4 animate-slide-up">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gold-100 to-gold-200 dark:from-navy-700 dark:to-navy-600
                        flex items-center justify-center shadow-xl mb-5">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-14 h-14 text-gold-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
          Daily Adhkar
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-base">Start your day with remembrance</p>
      </div>

      {/* ── Cards ── */}
      <div className="w-full max-w-sm space-y-4 mb-8">
        {/* Morning */}
        <button
          id="morning-adhkar-btn"
          onClick={() => navigate('/adhkar/morning')}
          className="w-full glass-card rounded-3xl p-5 flex items-center gap-4
                     hover:border-gold-400 dark:hover:border-gold-500 border-2 border-transparent
                     transition-all duration-200 hover:shadow-xl group active:scale-95"
        >
          <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-amber-500" fill="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="5"/>
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
            </svg>
          </div>
          <div className="flex-1 text-start">
            <p className="font-bold text-lg text-slate-800 dark:text-slate-100">Morning Adhkar</p>
            <p className="text-slate-500 dark:text-slate-400 text-sm arabic-text">أذكار الصباح</p>
          </div>
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-slate-400 group-hover:text-gold-500 transition-colors rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
          </svg>
        </button>

        {/* Evening */}
        <button
          id="evening-adhkar-btn"
          onClick={() => navigate('/adhkar/evening')}
          className="w-full glass-card rounded-3xl p-5 flex items-center gap-4
                     hover:border-gold-400 dark:hover:border-gold-500 border-2 border-transparent
                     transition-all duration-200 hover:shadow-xl group active:scale-95"
        >
          <div className="w-14 h-14 rounded-2xl bg-navy-100 dark:bg-navy-700 flex items-center justify-center shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-navy-500 dark:text-blue-300" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          </div>
          <div className="flex-1 text-start">
            <p className="font-bold text-lg text-slate-800 dark:text-slate-100">Evening Adhkar</p>
            <p className="text-slate-500 dark:text-slate-400 text-sm arabic-text">أذكار المساء</p>
          </div>
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-slate-400 group-hover:text-gold-500 transition-colors rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
          </svg>
        </button>
      </div>

      {/* ── Action buttons ── */}
      <div className="w-full max-w-sm flex gap-3">
        <button
          id="add-dhikr-home-btn"
          onClick={() => setShowAdd(true)}
          className="btn-gold flex-1 flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/>
          </svg>
          Add Dhikr
        </button>
        <button
          id="manage-btn"
          onClick={() => navigate('/admin')}
          className="btn-outline flex-1 flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
          Manage
        </button>
      </div>

      {/* ── Add Modal ── */}
      {showAdd && <AddDhikrModal onClose={() => setShowAdd(false)} />}
    </div>
  );
};

export default HomePage;
