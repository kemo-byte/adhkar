const STORAGE_KEY = 'adhkar-notification-settings';
const SENT_KEY = 'adhkar-notifications-sent';

export const DEFAULT_NOTIFICATION_SETTINGS = {
  enabled: false,
  morning: '06:00',
  evening: '18:00',
};

export const loadNotificationSettings = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return { ...DEFAULT_NOTIFICATION_SETTINGS, ...(saved || {}) };
  } catch {
    return DEFAULT_NOTIFICATION_SETTINGS;
  }
};

export const saveNotificationSettings = settings => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
};

const getSentNotifications = () => {
  try {
    return JSON.parse(localStorage.getItem(SENT_KEY) || '{}');
  } catch {
    return {};
  }
};

const showNotification = async ({ title, body, url }) => {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;

  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.ready;
      await registration.showNotification(title, {
        body,
        icon: `${process.env.PUBLIC_URL || ''}/logo192.png`,
        badge: `${process.env.PUBLIC_URL || ''}/logo192.png`,
        tag: 'adhkar-daily-reminder',
        data: { url },
      });
      return;
    } catch (error) {
      console.warn('[Notifications] Service worker notification failed:', error);
    }
  }

  new Notification(title, { body, icon: `${process.env.PUBLIC_URL || ''}/logo192.png` });
};

const checkSchedule = async (settings, messages) => {
  if (!settings.enabled || (!settings.morning && !settings.evening)) return;

  const now = new Date();
  const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const today = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  const sent = getSentNotifications();

  for (const type of ['morning', 'evening']) {
    if (settings[type] !== currentTime || sent[`${today}-${type}`]) continue;

    await showNotification({
      title: messages.title,
      body: messages[type],
      url: `${window.location.origin}${process.env.PUBLIC_URL || ''}/adhkar/${type}`,
    });
    sent[`${today}-${type}`] = true;
  }

  localStorage.setItem(SENT_KEY, JSON.stringify(sent));
};

export const startNotificationScheduler = messages => {
  const run = () => checkSchedule(loadNotificationSettings(), messages);
  run();
  const interval = window.setInterval(run, 60000);
  return () => window.clearInterval(interval);
};

export const requestNotificationPermission = () => {
  if (!('Notification' in window)) return Promise.resolve('unsupported');
  return Notification.requestPermission();
};
