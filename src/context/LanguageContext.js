// src/context/LanguageContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  ar: {
    // App
    appName:          'الخلاصة الحسناء',
    appSubtitle:      'أذكار الصباح والمساء',

    // Home
    homeTitle:        'أذكار اليوم',
    homeSubtitle:     'ابدأ يومك بذكر الله',
    morningAdhkar:    'أذكار الصباح',
    morningDesc:      'من الفجر حتى طلوع الشمس',
    eveningAdhkar:    'أذكار المساء',
    eveningDesc:      'من غروب الشمس حتى وقت صلاة العشاء',
    otherAdhkar:      'أذكار أخرى',
    otherDesc:        'أذكار متنوعة لا تتعلق بالصباح أو المساء',
    addDhikr:         'إضافة ذكر',
    manage:           'الإدارة',
    offline:          '📶 وضع بلا إنترنت — تُعرض البيانات المحفوظة',
    syncing:          '🔄 جارٍ المزامنة مع السيرفر…',
    syncPending:      '⏳ {count} عمليات في انتظار المزامنة',
    syncComplete:     '✅ تمت المزامنة بنجاح',
    offlineAuth:      '⚠️ تسجيل الدخول يتطلب اتصال بالإنترنت',
    notificationSettings: 'إعدادات التنبيهات',
    enableNotifications: 'تفعيل التنبيهات',
    morningNotification: 'وقت الصباح',
    eveningNotification: 'وقت المساء',
    saveNotificationSettings: 'حفظ أوقات التنبيه',
    notificationsSaved: 'تم حفظ التنبيهات على هذا الجهاز',
    nativeNotificationsSaved: 'تم حفظ التنبيهات وستعمل حتى بعد إغلاق التطبيق',
    notificationsOff: 'تم إيقاف التنبيهات',
    notificationsBlocked: 'السماح بالتنبيهات مرفوض من المتصفح',
    notificationsUnsupported: 'هذا المتصفح لا يدعم التنبيهات',
    notificationOfflineNote: 'تعمل مجاناً دون إنترنت أثناء تشغيل التطبيق أو عمله في الخلفية. قد يمنع المتصفح التنبيه بعد إغلاقه بالكامل.',
    nativeNotificationOfflineNote: 'تعمل مجاناً دون إنترنت حتى بعد إغلاق التطبيق. اسمح للتطبيق بإرسال التنبيهات عند الطلب.',
    notificationTitle: 'تذكير الأذكار',
    morningNotificationMessage: 'حان وقت أذكار الصباح',
    eveningNotificationMessage: 'حان وقت أذكار المساء',

    // App Download
    downloadAppTitle:  'تحميل تطبيق الهاتف',
    downloadAppDesc:   'حمل التطبيق لقراءة الأذكار مباشرة ودون الحاجة لإنترنت',
    googlePlayBtn:     'Google Play',
    appStoreBtn:       'App Store',
    androidLabel:      'Android',
    iosLabel:          'iOS',
    comingSoon:        'قريباً',
    notAvailableIos:   'نسخة iOS غير متوفرة حالياً — قريباً إن شاء الله',

    // Intro banner
    introBanner:      'الأذكار اليومية سُنَّة نبوية عظيمة تُحصِّن المسلم وتُقرِّبه من الله',
    morningTime:      ' أذكار الصباح: من الفجر حتى طلوع الشمس',
    eveningTime:      ' أذكار المساء: من غروب الشمس حتى صلاة العشاء',

    // Reading
    previous:         'السابق',
    next:             'التالي',
    swipe:            'اسحب للتنقل',
    tapToCount:       'اضغط للعدّ',
    completed:        '✓ أُتمَّ',
    noAdhkar:         'لا توجد أذكار في هذه الفئة بعد',
    backHome:         'العودة للرئيسية',
    loading:          'جارٍ التحميل…',

    // Admin
    adminPanel:       'لوحة الإدارة',
    manageAdhkar:     'إدارة الأذكار',
    searchPlaceholder:'ابحث عن ذكر...',
    filterAll:        'الكل',
    filterMorning:    'صباح',
    filterEvening:    'مساء',
    filterBoth:       'كلاهما',
    filterOther:      'أخرى',
    total:            'إجمالي',
    morning:          'صباح',
    evening:          'مساء',
    other:            'أخرى',
    noResults:        'لا توجد نتائج',
    edit:             'تعديل',
    delete:           'حذف',
    addNewDhikr:      'إضافة ذكر جديد',
    confirmDelete:    'تأكيد الحذف',
    confirmDeleteMsg: 'هل أنت متأكد من حذف هذا الذكر؟ لا يمكن التراجع عن هذا الإجراء.',
    cancel:           'إلغاء',
    logout:           'تسجيل الخروج',
    back:             'رجوع',

    // Modal
    editDhikr:        'تعديل الذكر',
    addDhikrTitle:    'إضافة ذكر جديد',
    arabicText:       'نص الذكر',
    englishText:      'النص الإنجليزي',
    optionalLabel:    '(اختياري)',
    repeatCount:      'عدد التكرار',
    time:             'الوقت',
    saveChanges:      'حفظ التعديلات',
    addDhikrBtn:      'إضافة الذكر',
    morningLabel:     'صباح',
    eveningLabel:     'مساء',
    bothLabel:        'كلاهما',
    otherLabel:       'أخرى',
    errorText:        'الرجاء إدخال نص الذكر',
    errorSave:        'حدث خطأ أثناء الحفظ. حاول مرة أخرى.',
    close:            'إغلاق',

    // Auth
    loginTitle:       'لوحة الإدارة',
    loginSubtitle:    'تسجيل الدخول',
    registerTitle:    'إنشاء حساب',
    registerSubtitle: 'انضم إلى تطبيق الأذكار',
    email:            'البريد الإلكتروني',
    password:         'كلمة المرور',
    confirmPassword:  'تأكيد كلمة المرور',
    displayName:      'الاسم',
    loginBtn:         'تسجيل الدخول',
    registerBtn:      'إنشاء الحساب',
    googleLogin:      'الدخول بـ Google',
    googleRegister:   'التسجيل بـ Google',
    haveAccount:      'لديك حساب؟ سجّل الدخول',
    noAccount:        'ليس لديك حساب؟ أنشئ حساباً',
    backToHome:       '← العودة للرئيسية',
    orDivider:        'أو',

    // Errors
    errUserNotFound:     'لم يُعثر على حساب بهذا البريد الإلكتروني.',
    errWrongPassword:    'كلمة المرور غير صحيحة.',
    errInvalidEmail:     'البريد الإلكتروني غير صالح.',
    errTooManyRequests:  'محاولات كثيرة جداً. حاول لاحقاً.',
    errInvalidCredential:'بيانات الدخول غير صحيحة.',
    errEmailExists:      'هذا البريد الإلكتروني مستخدم بالفعل.',
    errWeakPassword:     'كلمة المرور ضعيفة. يجب أن تكون 6 أحرف على الأقل.',
    errPasswordMatch:    'كلمتا المرور غير متطابقتين.',
    errDefault:          'حدث خطأ. حاول مرة أخرى.',
    errOffline:          'لا يوجد اتصال بالإنترنت. تسجيل الدخول يتطلب اتصال.',



    // Gamification / Completion
    congratsMorning1:  'ماشاء الله! أتممت أذكار الصباح 🌅',
    congratsMorning2:  'بارك الله فيك! بدأت يومك بذكر الله ✨',
    congratsMorning3:  'أذكار الصباح أُتمّت — حفظك الله 🤲',
    congratsEvening1:  'ماشاء الله! أتممت أذكار المساء 🌙',
    congratsEvening2:  'بارك الله فيك! ختمت يومك بذكر الله ✨',
    congratsEvening3:  'أذكار المساء أُتمّت — حفظك الله 🤲',
    congratsOther1:   'ماشاء الله! أتممت الأذكار الأخرى 📿',
    congratsOther2:   'بارك الله فيك! ذكرت الله بقلبك ✨',
    congratsOther3:   'الأذكار الأخرى أُتمّت — حفظك الله 🤲',
    completedAs:       'أُتمّ باسم',
    yourRank:          'ترتيبك',
    peersToday:        'أتمّوا اليوم',
    addNamePrompt:     'أضف اسمك لتتبع نتائجك ومقارنتها مع الآخرين!',
    addNameBtn:        'أضف اسمك',
    showPeers:         'عرض نتائج الآخرين',
    hidePeers:         'إخفاء نتائج الآخرين',
    you:               'أنت',
    viewRankings:      'عرض الترتيب',
    rankingsTitle:     'ترتيب الأذكار',
    setYourName:       'أضف اسمك',
    nameExplanation:   'اسمك يظهر في الترتيب لمقارنة نتائجك مع الآخرين',
    enterYourName:     'أدخل اسمك',
    errorNameRequired: 'الرجاء إدخال اسم',
    errorNameShort:    'الاسم يجب أن يكون 2 أحرف على الأقل',
    deviceInfo:        'جهازك:',
    saveName:          'حفظ الاسم',
    changeName:        'تغيير الاسم',
    totalDone:         'أُتمّت',
    streak:            'أيام متتالية',
    todayStatus:       'حالة اليوم',
    todayTab:          'اليوم',
    allTimeTab:        'الكل',
    noCompletionsToday:'لم يُتمّ أحد الأذكار اليوم',
    beTheFirst:        'كن أول من يُتمّ الأذكار!',
    noRankingsYet:     'لا يوجد ترتيب بعد',
    completeAdhkarToRank:'أتمّ الأذكار لتظهر في الترتيب',
    rankingsBtn:       '🏆 الترتيب',
    allCompleted:      'أتممت جميع الأذكار!',
    finishBtn:         'إنهاء',
    celebrationTitle:  'أحسنت! 🎉',

    made:          'صنع بـ ❤️',
  },

  en: {
    // App
    appName:          'Al-Khulasa Al-Hasnaa',
    appSubtitle:      'Morning & Evening Adhkar',

    // Home
    homeTitle:        'Daily Adhkar',
    homeSubtitle:     'Start your day with remembrance',
    morningAdhkar:    'Morning Adhkar',
    morningDesc:      'From dawn until sunrise',
    eveningAdhkar:    'Evening Adhkar',
    eveningDesc:      'From sunset until Isha prayer',
    otherAdhkar:      'Other Adhkar',
    otherDesc:        'Various adhkar not related to morning or evening',
    addDhikr:         'Add Dhikr',
    manage:           'Manage',
    offline:          '📶 Offline mode — showing cached data',
    syncing:          '🔄 Syncing with server…',
    syncPending:      '⏳ {count} operations pending sync',
    syncComplete:     '✅ Sync completed successfully',
    offlineAuth:      '⚠️ Login requires an internet connection',
    notificationSettings: 'Notification settings',
    enableNotifications: 'Enable notifications',
    morningNotification: 'Morning time',
    eveningNotification: 'Evening time',
    saveNotificationSettings: 'Save reminder times',
    notificationsSaved: 'Notifications saved on this device',
    nativeNotificationsSaved: 'Notifications saved and will work after the app is closed',
    notificationsOff: 'Notifications turned off',
    notificationsBlocked: 'Browser notification permission was denied',
    notificationsUnsupported: 'This browser does not support notifications',
    notificationOfflineNote: 'Free and offline while the app is open or running in the background. A browser may not alert after it is fully closed.',
    nativeNotificationOfflineNote: 'Free and offline even after the app is closed. Allow this app to send notifications when prompted.',
    notificationTitle: 'Adhkar reminder',
    morningNotificationMessage: 'It is time for Morning Adhkar',
    eveningNotificationMessage: 'It is time for Evening Adhkar',

    // App Download
    downloadAppTitle:  'Download App',
    downloadAppDesc:   'Get the app for easy offline access to daily adhkar',
    googlePlayBtn:     'Google Play',
    appStoreBtn:       'App Store',
    androidLabel:      'Android',
    iosLabel:          'iOS',
    comingSoon:        'Coming Soon',
    notAvailableIos:   'iOS version is not available yet — coming soon!',

    // Intro banner
    introBanner:      'Daily Adhkar is a great Sunnah that protects the Muslim and brings them closer to Allah',
    morningTime:      ' Morning Adhkar: From Fajr until Sunrise',
    eveningTime:      ' Evening Adhkar: From Sunset until Isha Prayer',

    // Reading
    previous:         'Previous',
    next:             'Next',
    swipe:            'Swipe',
    tapToCount:       'Tap to count',
    completed:        '✓ Done',
    noAdhkar:         'No adhkar in this category yet',
    backHome:         'Back to Home',
    loading:          'Loading…',

    // Admin
    adminPanel:       'Admin Panel',
    manageAdhkar:     'Manage Adhkar',
    searchPlaceholder:'Search adhkar...',
    filterAll:        'All',
    filterMorning:    'Morning',
    filterEvening:    'Evening',
    filterBoth:       'Both',
    filterOther:      'Other',
    total:            'Total',
    morning:          'Morning',
    evening:          'Evening',
    other:            'Other',
    noResults:        'No results found',
    edit:             'Edit',
    delete:           'Delete',
    addNewDhikr:      'Add New Dhikr',
    confirmDelete:    'Confirm Delete',
    confirmDeleteMsg: 'Are you sure you want to delete this dhikr? This action cannot be undone.',
    cancel:           'Cancel',
    logout:           'Logout',
    back:             'Back',

    // Modal
    editDhikr:        'Edit Dhikr',
    addDhikrTitle:    'Add New Dhikr',
    arabicText:       'Arabic Text',
    englishText:      'English Text',
    optionalLabel:    '(optional)',
    repeatCount:      'Repeat Count',
    time:             'Time',
    saveChanges:      'Save Changes',
    addDhikrBtn:      'Add Dhikr',
    morningLabel:     'Morning',
    eveningLabel:     'Evening',
    bothLabel:        'Both',
    otherLabel:       'Other',
    errorText:        'Please enter the dhikr text',
    errorSave:        'An error occurred while saving. Please try again.',
    close:            'Close',

    // Auth
    loginTitle:       'Admin Dashboard',
    loginSubtitle:    'Sign In',
    registerTitle:    'Create Account',
    registerSubtitle: 'Join the Adhkar App',
    email:            'Email Address',
    password:         'Password',
    confirmPassword:  'Confirm Password',
    displayName:      'Your Name',
    loginBtn:         'Sign In',
    registerBtn:      'Create Account',
    googleLogin:      'Continue with Google',
    googleRegister:   'Sign up with Google',
    haveAccount:      'Already have an account? Sign In',
    noAccount:        "Don't have an account? Register",
    backToHome:       '← Back to Home',
    orDivider:        'or',

    // Errors
    errUserNotFound:     'No account found with this email.',
    errWrongPassword:    'Incorrect password.',
    errInvalidEmail:     'Invalid email address.',
    errTooManyRequests:  'Too many attempts. Please try again later.',
    errInvalidCredential:'Invalid login credentials.',
    errEmailExists:      'This email is already in use.',
    errWeakPassword:     'Password is too weak. Minimum 6 characters.',
    errPasswordMatch:    'Passwords do not match.',
    errDefault:          'An error occurred. Please try again.',
    errOffline:          'No internet connection. Login requires connectivity.',

    // Gamification / Completion
    congratsMorning1:  'MashaAllah! You completed Morning Adhkar 🌅',
    congratsMorning2:  'BarakAllahu feek! You started your day with dhikr ✨',
    congratsMorning3:  'Morning Adhkar completed — May Allah protect you 🤲',
    congratsEvening1:  'MashaAllah! You completed Evening Adhkar 🌙',
    congratsEvening2:  'BarakAllahu feek! You ended your day with dhikr ✨',
    congratsEvening3:  'Evening Adhkar completed — May Allah protect you 🤲',
    congratsOther1:   'MashaAllah! You completed Other Adhkar 📿',
    congratsOther2:   'BarakAllahu feek! You remembered Allah ✨',
    congratsOther3:   'Other Adhkar completed — May Allah protect you 🤲',
    completedAs:       'Completed as',
    yourRank:          'Your Rank',
    peersToday:        'Peers Today',
    addNamePrompt:     'Add your name to track your results and compare with others!',
    addNameBtn:        'Add Your Name',
    showPeers:         'Show peer results',
    hidePeers:         'Hide peer results',
    you:               'You',
    viewRankings:      'View Rankings',
    rankingsTitle:     'Adhkar Rankings',
    setYourName:       'Set Your Name',
    nameExplanation:   'Your name appears in rankings so you can compare with others',
    enterYourName:     'Enter your name',
    errorNameRequired: 'Please enter a name',
    errorNameShort:    'Name must be at least 2 characters',
    deviceInfo:        'Your device:',
    saveName:          'Save Name',
    changeName:        'Change name',
    totalDone:         'Completed',
    streak:            'Day Streak',
    todayStatus:       'Today',
    todayTab:          'Today',
    allTimeTab:        'All Time',
    noCompletionsToday:'No one has completed adhkar today',
    beTheFirst:        'Be the first to complete adhkar!',
    noRankingsYet:     'No rankings yet',
    completeAdhkarToRank:'Complete adhkar to appear in rankings',
    rankingsBtn:       '🏆 Rankings',
    allCompleted:      'All adhkar completed!',
    finishBtn:         'Finish',
    celebrationTitle:  'Well done! 🎉',

    made:          'Made With ❤️',
  },
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('lang');
    if (saved) return saved;
    // Detect device language: if English, default to 'en'
    const deviceLang = navigator.language || navigator.userLanguage || 'ar';
    return deviceLang.startsWith('en') ? 'en' : 'ar';
  });

  const toggleLang = () => {
    const next = lang === 'ar' ? 'en' : 'ar';
    setLang(next);
    localStorage.setItem('lang', next);
  };

  // eslint-disable-next-line
  const t = (key, replacements) => {
    let str = translations[lang]?.[key] ?? translations['ar'][key] ?? key;
    // Support simple {count} style replacements
    if (replacements) {
      Object.entries(replacements).forEach(([k, v]) => {
        str = str.replace(`{${k}}`, v);
      });
    }
    return str;
  };
  const isRTL
   = lang === 'ar';

  // Dynamically update document title, html lang/dir, and manifest based on language
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', isRTL ? 'rtl' : 'ltr');

    document.title = `${t('appName')} - ${t('appSubtitle')}`;

    const manifestLink = document.getElementById('manifest-link');
    if (manifestLink) {
      manifestLink.setAttribute('href', isRTL
        ? `${process.env.PUBLIC_URL}/manifest.json`
        : `${process.env.PUBLIC_URL}/manifest.en.json`
      );
    }
  }, [lang, isRTL, t]);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);
