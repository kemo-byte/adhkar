// src/context/AuthContext.js
// ─────────────────────────────────────────────────────────────
// Auth context with offline awareness.
// • Auth requires internet (Firebase Auth is online-only).
// • We track online status so login/register pages can show
//   appropriate messages when offline.
// ─────────────────────────────────────────────────────────────
import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading]         = useState(true);
  const [isOnline, setIsOnline]       = useState(navigator.onLine);

  // ── Track network status ──────────────────────────────────────
  useEffect(() => {
    const goOnline  = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener('online',  goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online',  goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, user => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsub;
  }, []);

  const login         = (email, password) => signInWithEmailAndPassword(auth, email, password);
  const logout        = () => signOut(auth);
  const loginGoogle   = () => signInWithPopup(auth, googleProvider);

  const register      = async (email, password, displayName) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    if (displayName) {
      await updateProfile(cred.user, { displayName });
    }
    return cred;
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout, loginGoogle, register, loading, isOnline }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
