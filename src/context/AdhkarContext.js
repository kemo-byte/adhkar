// src/context/AdhkarContext.js
// ─────────────────────────────────────────────────────────────
// Offline-first Adhkar context.
// • Reads from localStorage cache instantly on startup.
// • If online, refreshes from Firestore and updates cache.
// • Writes go to local state immediately; Firestore writes
//   are queued when offline and flushed when back online.
// ─────────────────────────────────────────────────────────────
import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import {
  collection, getDocs, addDoc, deleteDoc, updateDoc,
  doc, orderBy, query,
} from 'firebase/firestore';
import { db } from '../firebase';
import { enqueue, getQueueLength, startAutoSync, stopAutoSync } from '../utils/syncQueue';

// ─── Cache helpers ────────────────────────────────────────────
const CACHE_KEY = 'adhkar-cache';

const saveToCache  = data => localStorage.setItem(CACHE_KEY, JSON.stringify(data));
const loadFromCache = () => {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
};

// ─── Reducer ──────────────────────────────────────────────────
const initialState = {
  adhkar:  loadFromCache() || [],
  loading: false,
  error:   null,
  offline: false,
  syncing: false,
  pendingOps: 0,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':    return { ...state, loading: action.payload };
    case 'SET_ADHKAR':     return { ...state, adhkar: action.payload, loading: false, offline: false };
    case 'SET_OFFLINE':    return { ...state, loading: false, offline: true };
    case 'SET_ERROR':      return { ...state, error: action.payload, loading: false };
    case 'ADD_DHIKR':      return { ...state, adhkar: [...state.adhkar, action.payload] };
    case 'DELETE_DHIKR':   return { ...state, adhkar: state.adhkar.filter(d => d.id !== action.payload) };
    case 'UPDATE_DHIKR':
      return {
        ...state,
        adhkar: state.adhkar.map(d => d.id === action.payload.id ? action.payload : d),
      };
    case 'SET_SYNCING':    return { ...state, syncing: action.payload };
    case 'SET_PENDING':    return { ...state, pendingOps: action.payload };
    default: return state;
  }
}

// ─── Context ──────────────────────────────────────────────────
const AdhkarContext = createContext();

export const AdhkarProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // ── Fetch all adhkar from Firestore (with offline fallback) ──
  const fetchAdhkar = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const q    = query(collection(db, 'adhkar'), orderBy('order', 'asc'));
      const snap = await getDocs(q);
      const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      dispatch({ type: 'SET_ADHKAR', payload: data });
      saveToCache(data);
    } catch (err) {
      const cached = loadFromCache();
      if (cached && cached.length > 0) {
        dispatch({ type: 'SET_OFFLINE' });
      } else {
        dispatch({ type: 'SET_ERROR', payload: err.message });
      }
    }
  }, []);

  // ── Initial load: use cache immediately, then try Firestore ──
  useEffect(() => {
    const cached = loadFromCache();
    if (cached && cached.length > 0) {
      // We already have cached data in initialState — just mark not loading
      dispatch({ type: 'SET_LOADING', payload: false });
      // Still try to refresh from Firestore if online
      if (navigator.onLine) {
        fetchAdhkar();
      }
    } else {
      // No cache — must fetch from Firestore
      fetchAdhkar();
    }
  }, [fetchAdhkar]);

  // ── Refresh data when coming back online ──
  useEffect(() => {
    const goOnline = () => {
      console.log('[Adhkar] Back online — refreshing data');
      fetchAdhkar();
    };
    window.addEventListener('online', goOnline);
    return () => window.removeEventListener('online', goOnline);
  }, [fetchAdhkar]);

  // ── Update pending ops count periodically ──
  useEffect(() => {
    const updatePending = () => dispatch({ type: 'SET_PENDING', payload: getQueueLength() });
    updatePending();
    const interval = setInterval(updatePending, 3000);
    return () => clearInterval(interval);
  }, []);

  // ── Auto-sync: flush queue when online ──
  useEffect(() => {
    const handlers = {
      addDoc: async ({ docData }) => {
        await addDoc(collection(db, 'adhkar'), docData);
      },
      deleteDoc: async ({ id }) => {
        await deleteDoc(doc(db, 'adhkar', id));
      },
      updateDoc: async ({ id, data }) => {
        await updateDoc(doc(db, 'adhkar', id), data);
      },
      addCompletion: async () => {}, // handled by CompletionContext
    };

    startAutoSync(handlers);

    return () => stopAutoSync();
  }, []);

  // ── After sync flush, refresh data from Firestore ──
  useEffect(() => {
    const handleSyncDone = () => {
      if (navigator.onLine) {
        dispatch({ type: 'SET_SYNCING', payload: false });
        fetchAdhkar();
      }
    };

    // Listen for custom sync-done event
    window.addEventListener('sync-done', handleSyncDone);
    return () => window.removeEventListener('sync-done', handleSyncDone);
  }, [fetchAdhkar]);

  // ── Add ──────────────────────────────────────────────────────
  const addDhikr = async ({ text, textEn, count, category }) => {
    const maxOrder = state.adhkar.reduce((m, d) => Math.max(m, d.order || 0), 0);
    const docData  = { text, count: Number(count), category, order: maxOrder + 1 };
    if (textEn && textEn.trim()) docData.textEn = textEn.trim();

    if (navigator.onLine) {
      try {
        const newDoc   = await addDoc(collection(db, 'adhkar'), docData);
        const newItem  = { id: newDoc.id, ...docData };
        dispatch({ type: 'ADD_DHIKR', payload: newItem });
        saveToCache([...state.adhkar, newItem]);
      } catch (err) {
        // Firestore write failed even though navigator.onLine — queue it
        console.warn('[Adhkar] addDoc failed, queuing:', err.message);
        const tempId = 'temp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
        const newItem = { id: tempId, ...docData };
        dispatch({ type: 'ADD_DHIKR', payload: newItem });
        saveToCache([...state.adhkar, newItem]);
        enqueue({ type: 'addDoc', payload: { docData } });
      }
    } else {
      // Offline — add locally with temp ID, queue for sync
      const tempId = 'temp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
      const newItem = { id: tempId, ...docData };
      dispatch({ type: 'ADD_DHIKR', payload: newItem });
      saveToCache([...state.adhkar, newItem]);
      enqueue({ type: 'addDoc', payload: { docData } });
    }
  };

  // ── Delete ───────────────────────────────────────────────────
  const deleteDhikr = async (id) => {
    // Remove from local state immediately
    const updated = state.adhkar.filter(d => d.id !== id);
    dispatch({ type: 'DELETE_DHIKR', payload: id });
    saveToCache(updated);

    // Skip Firestore for temp IDs (they haven't been synced yet)
    if (id.startsWith('temp_')) {
      // Remove from queue any addDoc ops for this temp item
      // (the item was never in Firestore, so just drop it)
      console.log('[Adhkar] Deleting temp item — no Firestore op needed');
      return;
    }

    if (navigator.onLine) {
      try {
        await deleteDoc(doc(db, 'adhkar', id));
      } catch (err) {
        console.warn('[Adhkar] deleteDoc failed, queuing:', err.message);
        enqueue({ type: 'deleteDoc', payload: { id } });
      }
    } else {
      enqueue({ type: 'deleteDoc', payload: { id } });
    }
  };

  // ── Update ───────────────────────────────────────────────────
  const updateDhikr = async (id, data) => {
    // Update local state immediately
    const existing = state.adhkar.find(d => d.id === id);
    const updated  = { ...existing, ...data };
    dispatch({ type: 'UPDATE_DHIKR', payload: updated });
    saveToCache(state.adhkar.map(d => d.id === id ? updated : d));

    // Skip Firestore for temp IDs
    if (id.startsWith('temp_')) {
      console.log('[Adhkar] Updating temp item — no Firestore op yet');
      return;
    }

    if (navigator.onLine) {
      try {
        await updateDoc(doc(db, 'adhkar', id), data);
      } catch (err) {
        console.warn('[Adhkar] updateDoc failed, queuing:', err.message);
        enqueue({ type: 'updateDoc', payload: { id, data } });
      }
    } else {
      enqueue({ type: 'updateDoc', payload: { id, data } });
    }
  };

  // ── Helpers ──────────────────────────────────────────────────
  const getByCategory = (category) =>
    state.adhkar.filter(d =>
      category === 'other'
        ? d.category === 'other'
        : d.category === category || d.category === 'both'
    ).sort((a, b) => (a.order || 0) - (b.order || 0));

  return (
    <AdhkarContext.Provider value={{
      ...state,
      fetchAdhkar,
      addDhikr,
      deleteDhikr,
      updateDhikr,
      getByCategory,
    }}>
      {children}
    </AdhkarContext.Provider>
  );
};

export const useAdhkar = () => useContext(AdhkarContext);
