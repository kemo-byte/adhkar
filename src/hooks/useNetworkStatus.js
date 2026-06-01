// src/hooks/useNetworkStatus.js
// ─────────────────────────────────────────────────────────────
// React hook that tracks browser online/offline status.
// Uses navigator.onLine + online/offline events.
// ─────────────────────────────────────────────────────────────
import { useState, useEffect } from 'react';

export const useNetworkStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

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

  return { isOnline };
};