// src/pages/LoginPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';

const LoginPage = () => {
  const { login }    = useAuth();
  const navigate     = useNavigate();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/admin');
    } catch (err) {
      const map = {
        'auth/user-not-found':  'لم يُعثر على حساب بهذا البريد الإلكتروني.',
        'auth/wrong-password':  'كلمة المرور غير صحيحة.',
        'auth/invalid-email':   'البريد الإلكتروني غير صالح.',
        'auth/too-many-requests': 'محاولات كثيرة جداً. حاول لاحقاً.',
        'auth/invalid-credential': 'بيانات الدخول غير صحيحة.',
      };
      setError(map[err.code] || 'حدث خطأ. حاول مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6
                    bg-gradient-to-b from-slate-100 to-blue-50 dark:from-navy-900 dark:to-navy-800 animate-fade-in">

      <div className="absolute top-5 left-5">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-sm glass-card rounded-3xl p-8 animate-scale-in">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gold-100 dark:bg-navy-700 flex items-center justify-center mb-4 shadow">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-9 h-9 text-gold-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">لوحة الإدارة</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Admin Dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1 text-end">
              البريد الإلكتروني
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-navy-600
                         bg-white dark:bg-navy-800 text-slate-800 dark:text-slate-100
                         focus:outline-none focus:ring-2 focus:ring-gold-400 transition"
              placeholder="admin@example.com"
              dir="ltr"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1 text-end">
              كلمة المرور
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-navy-600
                         bg-white dark:bg-navy-800 text-slate-800 dark:text-slate-100
                         focus:outline-none focus:ring-2 focus:ring-gold-400 transition"
              placeholder="••••••••"
              dir="ltr"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center bg-red-50 dark:bg-red-900/20 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            id="login-submit-btn"
            type="submit"
            disabled={loading}
            className="btn-gold w-full flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"/>
            ) : 'تسجيل الدخول'}
          </button>
        </form>

        <button
          onClick={() => navigate('/')}
          className="mt-5 w-full text-center text-sm text-slate-500 dark:text-slate-400
                     hover:text-gold-600 dark:hover:text-gold-400 transition"
        >
          ← العودة للرئيسية
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
