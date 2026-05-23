// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { ThemeProvider }    from './context/ThemeContext';
import { AuthProvider }     from './context/AuthContext';
import { AdhkarProvider }   from './context/AdhkarContext';
import { LanguageProvider } from './context/LanguageContext';
import ProtectedRoute       from './components/ProtectedRoute';

import HomePage          from './pages/HomePage';
import AdhkarReadingPage from './pages/AdhkarReadingPage';
import LoginPage         from './pages/LoginPage';
import RegisterPage      from './pages/RegisterPage';
import AdminPage         from './pages/AdminPage';

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AdhkarProvider>
          <LanguageProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/"                 element={<HomePage />} />
                <Route path="/adhkar/:category" element={<AdhkarReadingPage />} />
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
        </AdhkarProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;