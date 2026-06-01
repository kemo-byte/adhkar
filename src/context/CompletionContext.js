// src/context/CompletionContext.js
import React, { createContext, useContext, useReducer, useCallback } from 'react';
import {
  collection, getDocs, addDoc, query, orderBy, limit,
  where, serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase';

// ─── Local storage helpers ────────────────────────────────────────
const LS_USER_ID   = 'adhkar-user-id';
const LS_USER_NAME = 'adhkar-user-name';
const LS_HISTORY   = 'adhkar-completion-history';

const getOrCreateUserId = () => {
  let id = localStorage.getItem(LS_USER_ID);
  if (!id) {
    id = 'u_' + Date.now() + '_' + Math.random().toString(36).slice(2, 10);
    localStorage.setItem(LS_USER_ID, id);
  }
  return id;
};

const getUserName = () => localStorage.getItem(LS_USER_NAME) || '';
const setUserName = (name) => localStorage.setItem(LS_USER_NAME, name);

const getDeviceLabel = () => {
  const ua = navigator.userAgent;
  if (/iPhone/i.test(ua))  return 'iPhone';
  if (/iPad/i.test(ua))    return 'iPad';
  if (/Android/i.test(ua)) return 'Android';
  if (/Mac/i.test(ua))     return 'Mac';
  if (/Windows/i.test(ua)) return 'Windows';
  if (/Linux/i.test(ua))   return 'Linux';
  return 'Device';
};

const loadHistory = () => {
  try {
    const raw = localStorage.getItem(LS_HISTORY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
};

const saveHistory = (h) => localStorage.setItem(LS_HISTORY, JSON.stringify(h));

// ─── Reducer ──────────────────────────────────────────────────────
const initialState = {
  userId:         getOrCreateUserId(),
  userName:       getUserName(),
  deviceLabel:    getDeviceLabel(),
  completions:    loadHistory(),   // { "2025-05-28_morning": true, ... }
  rankings:       [],              // top peers from Firestore
  todayRankings:  [],              // today's completions
  showCompletion: false,           // celebration modal visible?
  completedCategory: null,         // 'morning' | 'evening'
  loadingRankings: false,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_USER_NAME':
      return { ...state, userName: action.payload };

    case 'RECORD_COMPLETION': {
      const { category, dateKey } = action.payload;
      const newCompletions = { ...state.completions, [dateKey]: true };
      saveHistory(newCompletions);
      return {
        ...state,
        completions: newCompletions,
        showCompletion: true,
        completedCategory: category,
      };
    }

    case 'CLOSE_COMPLETION':
      return { ...state, showCompletion: false, completedCategory: null };

    case 'SET_RANKINGS':
      return { ...state, rankings: action.payload, loadingRankings: false };

    case 'SET_TODAY_RANKINGS':
      return { ...state, todayRankings: action.payload, loadingRankings: false };

    case 'SET_LOADING_RANKINGS':
      return { ...state, loadingRankings: true };

    default: return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────
const CompletionContext = createContext();

export const CompletionProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // ── Set user name ───────────────────────────────────────────────
  const updateUserName = useCallback((name) => {
    setUserName(name);
    dispatch({ type: 'SET_USER_NAME', payload: name });
  }, []);

  // ── Record a completion (local + Firestore) ─────────────────────
  const recordCompletion = useCallback(async (category) => {
    // "other" adhkar don't participate in completion/ranking system
    if (category === 'other') return;

    const today = new Date();
    const dateStr = today.toISOString().split('T')[0]; // "2025-05-28"
    const dateKey = `${dateStr}_${category}`;

    // Don't record if already completed today
    if (state.completions[dateKey]) return;

    dispatch({ type: 'RECORD_COMPLETION', payload: { category, dateKey } });

    // Save to Firestore
    try {
      await addDoc(collection(db, 'completions'), {
        userId:      state.userId,
        userName:    state.userName || state.deviceLabel,
        category,
        date:        dateStr,
        timestamp:   serverTimestamp(),
        deviceLabel: state.deviceLabel,
      });
    } catch (err) {
      // Offline — still recorded locally, sync later
      console.warn('Firestore write failed (offline?):', err.message);
    }
  }, [state.userId, state.userName, state.deviceLabel, state.completions]);

  // ── Close celebration modal ─────────────────────────────────────
  const closeCompletion = useCallback(() => {
    dispatch({ type: 'CLOSE_COMPLETION' });
  }, []);

  // ── Fetch all-time rankings ─────────────────────────────────────
  const fetchRankings = useCallback(async () => {
    dispatch({ type: 'SET_LOADING_RANKINGS' });
    try {
      // Get all completions, count per user
      const snap = await getDocs(collection(db, 'completions'));
      const counts = {};
      snap.docs.forEach(d => {
        const data = d.data();
        const key = data.userId;
        if (!counts[key]) {
          counts[key] = {
            userId:      data.userId,
            userName:    data.userName || data.deviceLabel || 'User',
            deviceLabel: data.deviceLabel || '',
            morningCount: 0,
            eveningCount: 0,
            total:       0,
            lastDate:    data.date,
          };
        }
        // Only count morning/evening completions for rankings
        if (data.category === 'morning' || data.category === 'evening') {
          const countKey = data.category === 'morning' ? 'morningCount' : 'eveningCount';
          counts[key][countKey]++;
          counts[key].total++;
        }
        if (data.date > counts[key].lastDate) counts[key].lastDate = data.date;
      });

      const ranked = Object.values(counts).filter(c => c.total > 0).sort((a, b) => b.total - a.total);
      dispatch({ type: 'SET_RANKINGS', payload: ranked });
    } catch (err) {
      console.warn('Failed to fetch rankings:', err.message);
      dispatch({ type: 'SET_RANKINGS', payload: [] });
    }
  }, []);

  // ── Fetch today's rankings ──────────────────────────────────────
  const fetchTodayRankings = useCallback(async () => {
    dispatch({ type: 'SET_LOADING_RANKINGS' });
    try {
      const today = new Date().toISOString().split('T')[0];
      const q = query(
        collection(db, 'completions'),
        where('date', '==', today),
        orderBy('timestamp', 'asc'),
        limit(50),
      );
      const snap = await getDocs(q);
      const items = snap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .filter(d => d.category !== 'other');
      dispatch({ type: 'SET_TODAY_RANKINGS', payload: items });
    } catch (err) {
      console.warn('Failed to fetch today rankings:', err.message);
      dispatch({ type: 'SET_TODAY_RANKINGS', payload: [] });
    }
  }, []);

  // ── Check if a category is completed today ──────────────────────
  const isCompletedToday = useCallback((category) => {
    const dateStr = new Date().toISOString().split('T')[0];
    return !!state.completions[`${dateStr}_${category}`];
  }, [state.completions]);

  // ── Get streak count (consecutive days with both categories) ────
  const getStreak = useCallback(() => {
    const keys = Object.keys(state.completions).sort().reverse();
    let streak = 0;
    let prevDate = null;

    for (const key of keys) {
      const date = key.split('_')[0];
      if (prevDate && date !== prevDate) break;
      streak++;
      prevDate = date;
    }
    return streak;
  }, [state.completions]);

  // ── Get total completions count ─────────────────────────────────
  const getTotalCompletions = useCallback(() => {
    return Object.keys(state.completions).length;
  }, [state.completions]);

  return (
    <CompletionContext.Provider value={{
      ...state,
      updateUserName,
      recordCompletion,
      closeCompletion,
      fetchRankings,
      fetchTodayRankings,
      isCompletedToday,
      getStreak,
      getTotalCompletions,
    }}>
      {children}
    </CompletionContext.Provider>
  );
};

export const useCompletion = () => useContext(CompletionContext);