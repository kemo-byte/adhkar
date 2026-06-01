// src/utils/syncQueue.js
// ─────────────────────────────────────────────────────────────
// Offline-first sync queue.
// When the app is offline, Firestore write operations are stored
// in localStorage. When connectivity is restored the queue is
// flushed to Firestore automatically.
// ─────────────────────────────────────────────────────────────

const QUEUE_KEY = 'adhkar-sync-queue';

// ─── Queue persistence ────────────────────────────────────────
const loadQueue = () => {
  try {
    const raw = localStorage.getItem(QUEUE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
};

const saveQueue = (queue) => {
  localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
};

// ─── Enqueue an operation ─────────────────────────────────────
// op = { type: 'addDoc'|'deleteDoc'|'updateDoc'|'addCompletion', payload: {...} }
export const enqueue = (op) => {
  const queue = loadQueue();
  queue.push({ ...op, _id: Date.now() + '_' + Math.random().toString(36).slice(2, 8), _queuedAt: new Date().toISOString() });
  saveQueue(queue);
  console.log('[SyncQueue] Enqueued:', op.type);
};

// ─── Remove an item from the queue ────────────────────────────
const removeFromQueue = (_id) => {
  const queue = loadQueue().filter(item => item._id !== _id);
  saveQueue(queue);
};

// ─── Get current queue length ─────────────────────────────────
export const getQueueLength = () => loadQueue().length;

// ─── Flush the queue (process all pending ops) ────────────────
// Returns true if all ops succeeded, false if any failed (re-queued)
export const flushQueue = async (handlers) => {
  const queue = loadQueue();
  if (!queue.length) return true;

  console.log('[SyncQueue] Flushing', queue.length, 'pending operations…');

  let allSucceeded = true;

  for (const item of queue) {
    try {
      switch (item.type) {
        case 'addDoc':
          await handlers.addDoc(item.payload);
          break;
        case 'deleteDoc':
          await handlers.deleteDoc(item.payload);
          break;
        case 'updateDoc':
          await handlers.updateDoc(item.payload);
          break;
        case 'addCompletion':
          await handlers.addCompletion(item.payload);
          break;
        default:
          console.warn('[SyncQueue] Unknown op type:', item.type);
      }
      removeFromQueue(item._id);
      console.log('[SyncQueue] Flushed:', item.type, item._id);
    } catch (err) {
      console.warn('[SyncQueue] Failed to flush:', item.type, err.message);
      allSucceeded = false;
      // Stop flushing — we're probably offline again
      break;
    }
  }

  return allSucceeded;
};

// ─── Auto-sync: listen for online event and flush ─────────────
let _handlers = null;
let _listener = null;

export const startAutoSync = (handlers) => {
  _handlers = handlers;

  if (_listener) {
    window.removeEventListener('online', _listener);
  }

  _listener = async () => {
    console.log('[SyncQueue] Network online — auto-syncing…');
    // Small delay to let network stabilize
    await new Promise(r => setTimeout(r, 1000));
    await flushQueue(_handlers);
  };

  window.addEventListener('online', _listener);

  // Also try flushing immediately if we're already online on startup
  if (navigator.onLine && getQueueLength() > 0) {
    setTimeout(async () => {
      await flushQueue(_handlers);
    }, 2000);
  }
};

export const stopAutoSync = () => {
  if (_listener) {
    window.removeEventListener('online', _listener);
    _listener = null;
  }
  _handlers = null;
};