// src/context/AdhkarContext.js
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import {
  collection, getDocs, addDoc, deleteDoc, updateDoc,
  doc, orderBy, query,
} from 'firebase/firestore';
import { db } from '../firebase';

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
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':  return { ...state, loading: action.payload };
    case 'SET_ADHKAR':   return { ...state, adhkar: action.payload, loading: false, offline: false };
    case 'SET_OFFLINE':  return { ...state, loading: false, offline: true };
    case 'SET_ERROR':    return { ...state, error: action.payload, loading: false };
    case 'ADD_DHIKR':    return { ...state, adhkar: [...state.adhkar, action.payload] };
    case 'DELETE_DHIKR': return { ...state, adhkar: state.adhkar.filter(d => d.id !== action.payload) };
    case 'UPDATE_DHIKR':
      return {
        ...state,
        adhkar: state.adhkar.map(d => d.id === action.payload.id ? action.payload : d),
      };
    default: return state;
  }
}

// ─── Context ──────────────────────────────────────────────────
const AdhkarContext = createContext();

export const AdhkarProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // ── Fetch all adhkar from Firestore (with offline fallback) ──
  const fetchAdhkar = async () => {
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
  };

  useEffect(() => { fetchAdhkar(); }, []);

  // ── Add ──────────────────────────────────────────────────────
  const addDhikr = async ({ text, textEn, count, category }) => {
    const maxOrder = state.adhkar.reduce((m, d) => Math.max(m, d.order || 0), 0);
    const docData  = { text, count: Number(count), category, order: maxOrder + 1 };
    if (textEn && textEn.trim()) docData.textEn = textEn.trim();
    const newDoc   = await addDoc(collection(db, 'adhkar'), docData);
    const newItem  = { id: newDoc.id, ...docData };
    dispatch({ type: 'ADD_DHIKR', payload: newItem });
    saveToCache([...state.adhkar, newItem]);
  };

  // ── Delete ───────────────────────────────────────────────────
  const deleteDhikr = async (id) => {
    await deleteDoc(doc(db, 'adhkar', id));
    dispatch({ type: 'DELETE_DHIKR', payload: id });
    saveToCache(state.adhkar.filter(d => d.id !== id));
  };

  // ── Update ───────────────────────────────────────────────────
  const updateDhikr = async (id, data) => {
    await updateDoc(doc(db, 'adhkar', id), data);
    const updated = { ...state.adhkar.find(d => d.id === id), ...data };
    dispatch({ type: 'UPDATE_DHIKR', payload: updated });
    saveToCache(state.adhkar.map(d => d.id === id ? updated : d));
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
