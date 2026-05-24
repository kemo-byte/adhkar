// src/context/LanguageContext.js
import React, { createContext, useContext, useState } from 'react';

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
    addDhikr:         'إضافة ذكر',
    manage:           'الإدارة',
    offline:          '📶 وضع بلا إنترنت — تُعرض البيانات المحفوظة',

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
    total:            'إجمالي',
    morning:          'صباح',
    evening:          'مساء',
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
    repeatCount:      'عدد التكرار',
    time:             'الوقت',
    saveChanges:      'حفظ التعديلات',
    addDhikrBtn:      'إضافة الذكر',
    morningLabel:     'صباح',
    eveningLabel:     'مساء',
    bothLabel:        'كلاهما',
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
    addDhikr:         'Add Dhikr',
    manage:           'Manage',
    offline:          '📶 Offline mode — showing cached data',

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
    total:            'Total',
    morning:          'Morning',
    evening:          'Evening',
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
    repeatCount:      'Repeat Count',
    time:             'Time',
    saveChanges:      'Save Changes',
    addDhikrBtn:      'Add Dhikr',
    morningLabel:     'Morning',
    eveningLabel:     'Evening',
    bothLabel:        'Both',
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
    made:          'Made With ❤️',
  },
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'ar');

  const toggleLang = () => {
    const next = lang === 'ar' ? 'en' : 'ar';
    setLang(next);
    localStorage.setItem('lang', next);
  };

  const t = (key) => translations[lang]?.[key] ?? translations['ar'][key] ?? key;
  const isRTL = lang === 'ar';

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);
