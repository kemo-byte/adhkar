// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { ThemeProvider }      from './context/ThemeContext';
import { AuthProvider }       from './context/AuthContext';
import { AdhkarProvider }     from './context/AdhkarContext';
import { LanguageProvider }   from './context/LanguageContext';
import { CompletionProvider } from './context/CompletionContext';
import ProtectedRoute         from './components/ProtectedRoute';
import { useLang }            from './context/LanguageContext';
import {
  isNativeNotificationPlatform,
  loadNotificationSettings,
  scheduleNativeNotifications,
  startNotificationScheduler,
} from './utils/notificationScheduler';

import HomePage          from './pages/HomePage';
import AdhkarReadingPage from './pages/AdhkarReadingPage';
import LoginPage         from './pages/LoginPage';
import RegisterPage      from './pages/RegisterPage';
import AdminPage         from './pages/AdminPage';
import RankingPage       from './pages/RankingPage';

const NotificationScheduler = () => {
  const { t } = useLang();

  React.useEffect(() => {
    const messages = {
      title: t('notificationTitle'),
      morning: t('morningNotificationMessage'),
      evening: t('eveningNotificationMessage'),
    };

    if (isNativeNotificationPlatform()) {
      scheduleNativeNotifications(loadNotificationSettings(), messages).catch(error => {
        console.warn('[Notifications] Native scheduling failed:', error);
      });
      return undefined;
    }

    return startNotificationScheduler(messages);
  }, [t]);

  return null;
};

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AdhkarProvider>
          <CompletionProvider>
            <LanguageProvider>
              <BrowserRouter>
                <NotificationScheduler />
                <Routes>
                  <Route path="/"                 element={<HomePage />} />
                  <Route path="/adhkar/:category" element={<AdhkarReadingPage />} />
                  <Route path="/rankings"         element={<RankingPage />} />
                  <Route path="/login"            element={<LoginPage />} />
                  <Route path="/register"         element={<RegisterPage />} />
                  <Route path="/admin"            element={
                    <ProtectedRoute>
                      <AdminPage />
                    </ProtectedRoute>
                  } />
                  {/* Catch-all */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </BrowserRouter>
            </LanguageProvider>
          </CompletionProvider>
        </AdhkarProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;