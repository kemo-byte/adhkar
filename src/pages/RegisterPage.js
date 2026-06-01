// src/pages/RegisterPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import ThemeToggle from '../components/ThemeToggle';
import LanguageToggle from '../components/LanguageToggle';

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const RegisterPage = () => {
  const { register, loginGoogle, isOnline } = useAuth();
  const { t, isRTL }              = useLang();
  const navigate                  = useNavigate();

  const [displayName, setDisplayName] = useState('');
  const [email,       setEmail]       = useState('');
  const [password,    setPassword]    = useState('');
  const [confirm,     setConfirm]     = useState('');
  const [error,       setError]       = useState('');
  const [loading,     setLoading]     = useState(false);
  const [googleLoad,  setGoogleLoad]  = useState(false);

  const errMap = {
    'auth/email-already-in-use': t('errEmailExists'),
    'auth/invalid-email':        t('errInvalidEmail'),
    'auth/weak-password':        t('errWeakPassword'),
    'auth/too-many-requests':    t('errTooManyRequests'),
  };

  const handleRegister = async e => {
    e.preventDefault();
    setError('');
    if (password !== confirm) { setError(t('errPasswordMatch')); return; }
    setLoading(true);
    try {
      await register(email, password, displayName);
      navigate('/admin');
    } catch (err) {
      setError(errMap[err.code] || t('errDefault'));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    setGoogleLoad(true);
    try {
      await loginGoogle();
      navigate('/admin');
    } catch (err) {
      setError(errMap[err.code] || t('errDefault'));
    } finally {
      setGoogleLoad(false);
    }
  };

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col items-center justify-center px-6
                 bg-gradient-to-b from-slate-100 to-blue-50 dark:from-navy-900 dark:to-navy-800 animate-fade-in"
    >
      {/* Offline warning */}
      {!isOnline && (
        <div className="w-full max-w-sm mb-4 px-4 py-3 rounded-2xl bg-amber-50 dark:bg-amber-900/30
                        border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300
                        text-sm font-medium flex items-center gap-2 animate-fade-in">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636a9 9 0 010 12.728m-2.829-2.829a5 5 0 000-7.07m-4.243 4.243L3 3"/>
          </svg>
          {t('offlineAuth')}
        </div>
      )}

      {/* Top controls */}
      <div className="absolute top-5 left-5 flex gap-2">
        <LanguageToggle />
        <ThemeToggle />
      </div>

      <div className="w-full max-w-sm glass-card rounded-3xl p-8 animate-scale-in">
        {/* Logo */}
        <div className="flex flex-col items-center mb-7">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-100 to-gold-300 dark:from-navy-700 dark:to-navy-600
                          flex items-center justify-center mb-4 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-9 h-9 text-gold-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{t('registerTitle')}</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">{t('registerSubtitle')}</p>
        </div>

        {/* Google button */}
        <button
          id="google-register-btn"
          onClick={handleGoogle}
          disabled={googleLoad || !isOnline}
          className="w-full flex items-center justify-center gap-3 py-3 rounded-2xl border-2
                     border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800
                     text-slate-700 dark:text-slate-200 font-semibold text-sm
                     hover:border-gold-400 hover:shadow-md transition-all duration-200 active:scale-95 mb-4"
        >
          {googleLoad
            ? <div className="w-5 h-5 border-2 border-gold-500 border-t-transparent rounded-full animate-spin"/>
            : <GoogleIcon />}
          {t('googleRegister')}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-px bg-slate-200 dark:bg-navy-600"/>
          <span className="text-slate-400 text-xs font-medium">{t('orDivider')}</span>
          <div className="flex-1 h-px bg-slate-200 dark:bg-navy-600"/>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          {/* Display Name */}
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
              {t('displayName')}
            </label>
            <input
              id="register-name"
              type="text"
              value={displayName}
              onChange={e => setDisplayName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-navy-600
                         bg-white dark:bg-navy-800 text-slate-800 dark:text-slate-100
                         focus:outline-none focus:ring-2 focus:ring-gold-400 transition"
              placeholder={isRTL ? 'الاسم الكامل' : 'Full Name'}
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
              {t('email')}
            </label>
            <input
              id="register-email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              dir="ltr"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-navy-600
                         bg-white dark:bg-navy-800 text-slate-800 dark:text-slate-100
                         focus:outline-none focus:ring-2 focus:ring-gold-400 transition"
              placeholder="email@example.com"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
              {t('password')}
            </label>
            <input
              id="register-password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              dir="ltr"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-navy-600
                         bg-white dark:bg-navy-800 text-slate-800 dark:text-slate-100
                         focus:outline-none focus:ring-2 focus:ring-gold-400 transition"
              placeholder="••••••••"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
              {t('confirmPassword')}
            </label>
            <input
              id="register-confirm"
              type="password"
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
              required
              dir="ltr"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-navy-600
                         bg-white dark:bg-navy-800 text-slate-800 dark:text-slate-100
                         focus:outline-none focus:ring-2 focus:ring-gold-400 transition"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center bg-red-50 dark:bg-red-900/20 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            id="register-submit-btn"
            type="submit"
            disabled={loading || !isOnline}
            className="btn-gold w-full flex items-center justify-center gap-2 mt-1"
          >
            {loading
              ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"/>
              : t('registerBtn')}
          </button>
        </form>

        <button
          id="go-to-login-btn"
          onClick={() => navigate('/login')}
          className="mt-4 w-full text-center text-sm text-slate-500 dark:text-slate-400
                     hover:text-gold-600 dark:hover:text-gold-400 transition"
        >
          {t('haveAccount')}
        </button>

        <button
          id="register-back-home-btn"
          onClick={() => navigate('/')}
          className="mt-2 w-full text-center text-sm text-slate-400 dark:text-slate-500
                     hover:text-gold-600 dark:hover:text-gold-400 transition"
        >
          {t('backToHome')}
        </button>
      </div>
    </div>
  );
};

export default RegisterPage;
