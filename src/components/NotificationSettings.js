import React, { useEffect, useState } from 'react';
import { useLang } from '../context/LanguageContext';
import {
  isNativeNotificationPlatform,
  loadNotificationSettings,
  requestNotificationPermission,
  saveNotificationSettings,
  scheduleNativeNotifications,
} from '../utils/notificationScheduler';

const NotificationSettings = () => {
  const { t, isRTL } = useLang();
  const isNative = isNativeNotificationPlatform();
  const [settings, setSettings] = useState(loadNotificationSettings);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('');

  const update = (key, value) => setSettings(current => ({ ...current, [key]: value }));

  const save = async event => {
    event.preventDefault();
    setStatus('');

    if (settings.enabled) {
      const permission = await requestNotificationPermission();
      if (permission !== 'granted') {
        update('enabled', false);
        setStatus(permission === 'unsupported' ? t('notificationsUnsupported') : t('notificationsBlocked'));
        return;
      }
    }

    saveNotificationSettings(settings);
    if (isNative) {
      await scheduleNativeNotifications(settings, {
        title: t('notificationTitle'),
        morning: t('morningNotificationMessage'),
        evening: t('eveningNotificationMessage'),
      });
    }
    setStatus(settings.enabled ? t(isNative ? 'nativeNotificationsSaved' : 'notificationsSaved') : t('notificationsOff'));
  };

  useEffect(() => {
    if (!open) setStatus('');
  }, [open]);

  return (
    <section className="w-full max-w-sm mb-5 glass-card rounded-2xl p-4" dir={isRTL ? 'rtl' : 'ltr'}>
      <button
        type="button"
        onClick={() => setOpen(value => !value)}
        className="w-full flex items-center justify-between text-slate-800 dark:text-slate-100"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2 font-bold"><span aria-hidden="true">🔔</span>{t('notificationSettings')}</span>
        <span aria-hidden="true" className="text-slate-400">{open ? '−' : '+'}</span>
      </button>

      {open && (
        <form onSubmit={save} className="mt-4 space-y-4">
          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            {t(isNative ? 'nativeNotificationOfflineNote' : 'notificationOfflineNote')}
          </p>
          <label className="flex items-center justify-between gap-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
            <span>{t('enableNotifications')}</span>
            <input
              type="checkbox"
              checked={settings.enabled}
              onChange={event => update('enabled', event.target.checked)}
              className="h-5 w-5 accent-gold-500"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm text-slate-600 dark:text-slate-300">
              <span className="mb-1 block">🌅 {t('morningNotification')}</span>
              <input type="time" value={settings.morning} onChange={event => update('morning', event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 dark:border-navy-600 dark:bg-navy-700" />
            </label>
            <label className="text-sm text-slate-600 dark:text-slate-300">
              <span className="mb-1 block">🌙 {t('eveningNotification')}</span>
              <input type="time" value={settings.evening} onChange={event => update('evening', event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 dark:border-navy-600 dark:bg-navy-700" />
            </label>
          </div>
          <button type="submit" className="btn-gold w-full">{t('saveNotificationSettings')}</button>
          {status && <p role="status" className="text-xs text-center text-slate-600 dark:text-slate-300">{status}</p>}
        </form>
      )}
    </section>
  );
};

export default NotificationSettings;
