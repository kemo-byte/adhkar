# Adhkar App Developer Guide

This guide explains the Adhkar application for a developer who understands general programming but is beginning with React. It describes how the current source works, where responsibilities live, how data moves through the app, and how to run and deploy it.

## 1. What The Application Does

Adhkar is a bilingual Arabic/English web application for reading morning, evening, and other adhkar. A user selects a category, repeats each dhikr the required number of times, and completes the session. Morning and evening completions are stored locally and synchronized with Firebase so they can appear in rankings.

The application also provides:

- Arabic right-to-left and English left-to-right layouts.
- Light and dark themes.
- Cached adhkar content for offline reading.
- A synchronization queue for offline writes.
- Daily and all-time rankings.
- Browser and native Android reminders.
- An authenticated management area for adding, editing, and deleting adhkar.
- PWA installation and an Android package built with Capacitor.

The main application shell is defined in [`App()`](src/App.js:49). The React entry point is [`index.js`](src/index.js:1).

## 2. Technology Stack

The project uses:

- React 18 with functional components and hooks.
- Create React App through [`react-scripts`](package.json:32).
- React Router for client-side navigation.
- Firebase Authentication and Firestore.
- Tailwind CSS plus custom CSS.
- Capacitor for Android packaging and native notifications.
- A browser service worker for PWA caching.
- Browser `localStorage` for preferences, cache, anonymous identity, and pending work.

The dependency and script definitions are in [`package.json`](package.json:1).

## 3. How React Starts The App

The browser loads [`public/index.html`](public/index.html:1), which contains the `root` element. Then [`src/index.js`](src/index.js:1) does four important things:

1. Imports React and the root renderer.
2. Imports [`App`](src/App.js:49) and global CSS.
3. Creates a React root with `createRoot()`.
4. Registers the service worker.

The render tree uses [`React.StrictMode`](src/index.js:8). Strict Mode performs extra development checks. It can make some effects appear to run more than once during development, but it does not change the production behavior.

A simplified startup flow is:

```text
HTML document
  -> React root
  -> App provider tree
  -> BrowserRouter
  -> selected page
```

## 4. React Concepts Used In This Project

### Components

A component is a JavaScript function that returns JSX. JSX looks like HTML, but it is JavaScript syntax that describes the UI. For example, [`HomePage()`](src/pages/HomePage.js:14) returns the home screen, while [`ThemeToggle()`](src/components/ThemeToggle.js:5) returns one small reusable control.

Pages are large route-level components. Components are reusable pieces placed inside pages.

### Props

Props are inputs passed from a parent component to a child component. [`AddDhikrModal()`](src/components/AddDhikrModal.js:6) receives `onClose` and `editItem` props. The modal can therefore be used both for creating a new dhikr and editing an existing one.

`children` is a special prop used by wrapper components. [`ProtectedRoute()`](src/components/ProtectedRoute.js:6) receives its protected page as `children`.

### State

State is data owned by a component that can change over time. [`useState()`](src/pages/AdhkarReadingPage.js:18) stores the current item index, repetition counter, animation direction, and completion state.

When state changes, React renders the component again. The component function runs again and produces updated JSX.

### Effects

[`useEffect()`](src/pages/AdhkarReadingPage.js:27) runs code related to the outside world, such as browser event listeners, timers, audio, or network requests. Effects should normally declare dependencies and return cleanup code when they create listeners or timers.

The contexts use effects to subscribe to Firebase and browser connectivity. The home page currently has an effect that creates an intro timeout without a dependency array or cleanup; this is a maintenance issue because a timeout is created after every render.

### Refs

[`useRef()`](src/pages/AdhkarReadingPage.js:22) stores a mutable value without causing a render when it changes. The reading page uses refs for touch coordinates, the card DOM element, and the audio object.

### Context

Context shares state with many descendants without passing props through every intermediate component. The app creates contexts for authentication, adhkar, completions, language, and theme.

A context normally has three parts:

1. A provider that owns the state.
2. A value object exposed by the provider.
3. A custom hook used by descendants.

For example, [`useAuth()`](src/context/AuthContext.js:12) gives pages access to the current user and authentication functions.

### Reducers

A reducer is a function that receives the current state and an action, then returns the next state. [`reducer()`](src/context/AdhkarContext.js:38) handles actions such as setting adhkar, adding a dhikr, deleting a dhikr, and changing synchronization status.

Reducers are useful when several related state values change together. The completion state follows the same pattern in [`CompletionContext.js`](src/context/CompletionContext.js:89).

### Controlled Forms

A controlled input gets its value from React state and reports changes through an event handler. [`AddDhikrModal()`](src/components/AddDhikrModal.js:6) keeps Arabic text, English text, count, and category in state. On submit, it validates the form and calls a context function.

## 5. Provider Tree And Routing

The provider hierarchy is assembled in [`App()`](src/App.js:49):

```text
ThemeProvider
  AuthProvider
    AdhkarProvider
      CompletionProvider
        LanguageProvider
          BrowserRouter
            routes and pages
```

A provider must appear above any component that calls its context hook. For example, pages can call `useLang()` because `LanguageProvider` wraps the router and all routes.

The route table in [`App.js`](src/App.js:58) maps URLs to pages:

| URL | Page | Purpose |
|---|---|---|
| `/` | [`HomePage`](src/pages/HomePage.js:14) | Home screen and category selection |
| `/adhkar/:category` | [`AdhkarReadingPage`](src/pages/AdhkarReadingPage.js:9) | Read and count one category |
| `/rankings` | [`RankingPage`](src/pages/RankingPage.js:11) | View today and all-time rankings |
| `/login` | [`LoginPage`](src/pages/LoginPage.js:18) | Firebase login |
| `/register` | [`RegisterPage`](src/pages/RegisterPage.js:18) | Firebase registration |
| `/admin` | [`AdminPage`](src/pages/AdminPage.js:20) | Manage adhkar |

The `:category` segment is read with [`useParams()`](src/pages/AdhkarReadingPage.js:11). The page passes that value to `getByCategory()` from the adhkar context.

Unknown URLs are redirected to the home route with [`Navigate`](src/App.js:75).

## 6. Authentication And Admin Access

Firebase initialization is centralized in [`firebase.js`](src/firebase.js:1). It exports the Firestore database, Firebase Auth instance, and Google provider.

[`AuthProvider`](src/context/AuthContext.js:21) listens for Firebase auth changes with [`onAuthStateChanged()`](src/context/AuthContext.js:30). It exposes:

- `currentUser`
- `loading`
- `isOnline`
- `login()`
- `logout()`
- `loginGoogle()`
- `register()`

Email/password login is implemented in [`LoginPage.js`](src/pages/LoginPage.js:18). Registration, including display name and password confirmation, is implemented in [`RegisterPage.js`](src/pages/RegisterPage.js:18).

The `/admin` route is wrapped by [`ProtectedRoute()`](src/components/ProtectedRoute.js:6). If no Firebase user exists, it redirects to `/login`.

Important security note: this frontend check only verifies that a user is signed in. It does not prove that the user is an administrator. Actual admin authorization must be enforced in Firestore Security Rules or through a server-side authorization system.

Authentication requires network access. The application supports offline reading and offline completion recording, but it does not provide offline login.

## 7. Adhkar Content State

[`AdhkarProvider`](src/context/AdhkarContext.js:60) owns the adhkar list and its synchronization state.

The Firestore collection is named `adhkar`. Each item is converted from a Firestore document into an object containing its document ID and data fields:

```js
{
  id,
  text,
  textEn,
  count,
  category,
  order
}
```

The initial list is loaded from the `adhkar-cache` local-storage key. The provider then tries to fetch the current remote list ordered by `order`.

The context exposes:

- `adhkar`: all loaded items.
- `loading`: whether content is loading.
- `error`: the latest content error.
- `offline`: whether the content layer is offline.
- `syncing`: whether queued operations are being flushed.
- `pendingOps`: number of queued operations.
- `addDhikr()`.
- `deleteDhikr()`.
- `updateDhikr()`.
- `getByCategory()`.

`getByCategory()` includes items assigned to the requested category and items assigned to `both`. The `other` category only includes items explicitly assigned to `other`.

### Offline content writes

When a user adds, edits, or deletes content, the provider updates local state first. This makes the interface responsive. If the remote Firestore write cannot be completed, the operation is saved in the synchronization queue.

New offline items receive a temporary local ID. They can be displayed immediately, but they are not sent to Firestore until they have a real remote document ID. This area should be tested carefully when extending offline editing because a later edit to a temporary item is not explicitly merged into the original queued add payload.

## 8. Completion State And Rankings

[`CompletionProvider`](src/context/CompletionContext.js:136) owns anonymous identity, completion history, rankings, and completion UI state.

On first use it creates a local ID such as `u_...` and stores it under `adhkar-user-id`. This means rankings identify the device profile rather than requiring an account. The display name is stored locally under `adhkar-user-name`.

The provider stores:

- Completion history.
- Cached all-time rankings.
- Cached today rankings.
- User name and device label.
- Pending completion writes.
- The completion modal state.

`recordCompletion(category)` ignores `other`, prevents duplicate completion for the same category and date, writes local history immediately, and then tries to add a document to the `completions` Firestore collection.

A completion document contains:

```js
{
  userId,
  userName,
  category,
  date,
  timestamp,
  deviceLabel
}
```

[`RankingPage()`](src/pages/RankingPage.js:11) provides two views:

- Today: individual completion entries for the current date.
- All time: grouped counts by `userId`, sorted by total completion count.

Useful helpers include [`isCompletedToday()`](src/context/CompletionContext.js:326), [`getStreak()`](src/context/CompletionContext.js:331), and [`getTotalCompletions()`](src/context/CompletionContext.js:345).

The current streak implementation should be reviewed if streak semantics become important: the comment describes consecutive days with both categories, but the calculation should be verified against that exact rule.

## 9. Reading A Category

[`AdhkarReadingPage()`](src/pages/AdhkarReadingPage.js:9) is the main interaction screen.

Its local state tracks:

- `index`: current dhikr item.
- `counter`: repetitions completed for that item.
- `animDir`: transition direction.
- `allDone`: whether the category is finished.

The user can move between items with buttons or horizontal swipes. The swipe threshold is 50 pixels. A tap increments the counter until it reaches the current item's `count`. The page plays `/click/clear.wav` for the interaction.

The page renders Arabic text always. When the selected language is English and `textEn` exists, it also renders the English translation.

After the final item is counted, the user can finish the session. Morning and evening sessions call `recordCompletion()`, which causes [`CompletionModal()`](src/components/CompletionModal.js:7) to show the celebration and current ranking information. `other` is intentionally excluded from rankings and completion history.

The page resets the counter when the item changes. It currently does not explicitly block navigation to the next item before the current item reaches its target count, so this behavior should be considered when changing the reading flow.

## 10. Language And RTL Layout

Translations are stored in the `translations` object in [`LanguageContext.js`](src/context/LanguageContext.js:4). The provider exposes:

- `lang`: `ar` or `en`.
- `toggleLang()`.
- `t(key, replacements)`.
- `isRTL`.

Components should use [`t()`](src/context/LanguageContext.js:382) instead of hard-coding visible interface text. Replacement values use keys such as `{count}`.

The provider updates:

- The HTML `lang` attribute.
- The HTML `dir` attribute.
- The document title.
- The manifest link, switching between [`manifest.json`](public/manifest.json:1) and [`manifest.en.json`](public/manifest.en.json:1).

Arabic is the default language unless local storage or device language detection selects English. [`LanguageToggle()`](src/components/LanguageToggle.js:5) changes the language.

To add a translation:

1. Add the same key to both the Arabic and English translation objects.
2. Use the key in a component through `t('key')`.
3. Add replacement values only when the message needs dynamic text.

## 11. Theme And Styling

[`ThemeProvider`](src/context/ThemeContext.js:6) loads `adhkar-theme` from local storage. If no preference exists, it checks the operating system color scheme. It applies or removes the `dark` class on the HTML element.

[`tailwind.config.js`](tailwind.config.js:1) configures class-based dark mode, custom gold and navy colors, Arabic and sans-serif font families, and custom animations. [`postcss.config.js`](postcss.config.js:1) runs Tailwind and Autoprefixer during CSS processing.

Global rules and reusable custom classes are in [`index.css`](src/index.css:1). This file includes Tailwind layers and classes such as `.glass-card`, `.btn-gold`, `.btn-outline`, `.progress-bar`, and animation definitions.

Use Tailwind utility classes for local layout and spacing. Use [`index.css`](src/index.css:1) for global behavior, reusable visual patterns, font setup, direction, and custom animations.

## 12. Offline Architecture

There are two separate offline mechanisms:

1. The service worker caches the web application shell and static assets.
2. React contexts cache data and queue writes in local storage.

The queue implementation is [`syncQueue.js`](src/utils/syncQueue.js:1). It stores operations under `adhkar-sync-queue`. Supported operation types are:

- `addDoc`
- `deleteDoc`
- `updateDoc`
- `addCompletion`

[`enqueue()`](src/utils/syncQueue.js:25) adds an operation. [`flushQueue()`](src/utils/syncQueue.js:43) processes operations in order and removes successful ones. It stops when an operation fails, leaving the remaining operations for a later retry.

[`startAutoSync()`](src/utils/syncQueue.js:86) listens for the browser `online` event, waits briefly for the connection to stabilize, and then flushes the queue.

Both the adhkar and completion contexts install synchronization handlers. When changing this code, keep operation ownership clear so a handler for one domain does not accidentally process another domain's payload.

The contexts also listen for browser online/offline events. [`useNetworkStatus()`](src/hooks/useNetworkStatus.js:8) provides a reusable version of this behavior, although the contexts currently contain their own similar listeners.

## 13. PWA And Service Worker

[`register()`](src/serviceWorkerRegistration.js:10) registers [`public/service-worker.js`](public/service-worker.js:1) after the page loads. On localhost it first checks that the service-worker file exists.

The service worker:

- Pre-caches the app shell, manifests, images, and sounds.
- Uses cache-first behavior for static assets.
- Uses network-first behavior for pages and dynamic requests.
- Falls back to cached `index.html` for navigation when offline.
- Skips Firebase and Google network requests because Firebase handles its own communication.
- Handles notification clicks by opening or focusing the target URL.

The cache name is currently `adhkar-cache-v3` in [`public/service-worker.js`](public/service-worker.js:10). Change the cache version when changing the pre-cached asset set so old caches are removed during activation.

## 14. Notifications

Notification behavior is centralized in [`notificationScheduler.js`](src/utils/notificationScheduler.js:1).

On a native Capacitor platform, the app uses `@capacitor/local-notifications` to request permission, cancel existing reminder IDs, and schedule daily morning and evening notifications.

On the web, the scheduler uses the browser `Notification` API. It prefers the service worker's `showNotification()` method and falls back to the page-level notification constructor. It checks the schedule every 60 seconds and stores sent notification keys so a reminder is not repeated during the same scheduled period.

[`NotificationSettings()`](src/components/NotificationSettings.js:11) lets the user enable reminders and choose morning/evening times. [`NotificationScheduler()`](src/App.js:26) starts the scheduler with translated messages.

Notification permissions are controlled by the browser or operating system. A user can enable the setting in the app while still blocking permission at the platform level.

## 15. Admin Content Management

[`AdminPage()`](src/pages/AdminPage.js:20) consumes adhkar and authentication context. It supports:

- Search in Arabic text or English translation.
- Category filtering.
- Statistics.
- Add and edit through [`AddDhikrModal()`](src/components/AddDhikrModal.js:6).
- Delete confirmation.
- Logout.

The modal sends its data to `addDhikr()` or `updateDhikr()`. The context is responsible for local state, Firestore writes, caching, and queueing failures.

## 16. Firebase Setup

Copy [`.env.example`](.env.example:1) to `.env.local` and fill in the Firebase project values:

- `REACT_APP_FB_API_KEY`
- `REACT_APP_FB_AUTH_DOMAIN`
- `REACT_APP_FB_PROJECT_ID`
- `REACT_APP_FB_STORAGE_BUCKET`
- `REACT_APP_FB_MESSAGING_SENDER_ID`
- `REACT_APP_FB_APP_ID`
- `REACT_APP_ANDROID_DOWNLOAD_URL` (optional)

Create or select a Firebase project, then:

1. Register a web app and copy its configuration values.
2. Enable Email/Password authentication if using email login.
3. Enable Google authentication if using Google login.
4. Create the Firestore database.
5. Create the `adhkar` and `completions` collections or allow the app to create documents through approved writes.
6. Configure Firestore Security Rules. Do not rely on [`ProtectedRoute()`](src/components/ProtectedRoute.js:6) for database security.

The Firebase client configuration is in [`firebase.js`](src/firebase.js:13). The fallback placeholders in that file are not a substitute for a correctly configured environment.

## 17. Running The Project

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Create a production build:

```bash
npm run build
```

Run the test command:

```bash
npm test
```

The current repository README is still the default Create React App document; this guide is the application-specific reference.

## 18. Web Deployment

The Netlify configuration is [`netlify.toml`](netlify.toml:1). It runs `npm run build`, publishes the `build` directory, and redirects every route to `index.html` so React Router can handle client-side URLs.

The same SPA fallback is also present in [`public/_redirects`](public/_redirects:1).

A production deployment needs:

- The Firebase environment variables configured in the hosting provider.
- Firestore and Authentication configured in Firebase.
- The SPA fallback enabled.
- HTTPS for service workers and browser notifications outside localhost.

## 19. Android Packaging

Capacitor is configured in [`capacitor.config.js`](capacitor.config.js:1). The app ID is `com.kemobyte.adhkar`, the display name is `Adhkar`, and the web directory is `build`.

Useful scripts from [`package.json`](package.json:24):

```bash
npm run android:sync
npm run android:open
npm run android:build
```

The normal flow is:

1. Build the React application.
2. Copy the build output into the Android project with Capacitor sync.
3. Open the native project in Android Studio or build it with Gradle.
4. Test notification permission, deep links, icons, and offline behavior on a device.

The native Android project lives under [`android/`](android/:1). The APK download shown in the web application defaults to [`public/adhkar.apk`](public/adhkar.apk:1), unless `REACT_APP_ANDROID_DOWNLOAD_URL` overrides it.

## 20. Typical User And Data Flows

### Anonymous reading flow

```text
HomePage
  -> /adhkar/morning or /adhkar/evening
  -> AdhkarReadingPage loads category from AdhkarContext
  -> user taps repetitions
  -> recordCompletion updates local history
  -> Firestore write succeeds or enters sync queue
  -> CompletionModal displays result
```

### Offline completion flow

```text
cached adhkar and local history
  -> user completes a session
  -> local state updates immediately
  -> addCompletion is queued
  -> browser fires online event
  -> syncQueue flushes the operation
```

### Admin flow

```text
LoginPage or RegisterPage
  -> Firebase authentication
  -> ProtectedRoute allows /admin
  -> AdminPage opens AddDhikrModal
  -> AdhkarContext updates local state
  -> Firestore write succeeds or is queued
```

## 21. Recommended Development Approach

When adding a feature, first identify its ownership:

- Visual-only behavior belongs in a component or page.
- Shared user/session state belongs in the appropriate context.
- Remote persistence belongs in a context or utility responsible for that domain.
- Reusable browser behavior belongs in a hook or utility.
- Route-level access belongs in [`App.js`](src/App.js:49) and, when required, [`ProtectedRoute.js`](src/components/ProtectedRoute.js:1).
- New visible text belongs in [`LanguageContext.js`](src/context/LanguageContext.js:4).

A practical implementation sequence is:

1. Add or update the translation keys.
2. Add local component state for temporary UI state.
3. Add a context value only if multiple unrelated components need the data.
4. Add persistence and offline behavior if the feature changes remote data.
5. Add loading, empty, offline, and error states.
6. Test both Arabic and English layouts.
7. Test a normal network, offline startup, and reconnection.
8. Test the web build and Android build when the change touches platform behavior.

## 22. Current Maintenance Notes

The following source-level issues are worth addressing in future work:

- The home-page intro effect creates repeated timers because it lacks dependencies and cleanup.
- Frontend authentication is not sufficient for admin authorization; Firestore rules must enforce it.
- Temporary offline adhkar IDs need careful handling when an item is edited before its queued creation is synchronized.
- Both major contexts call the shared auto-sync startup function, so queue handler coordination should be reviewed.
- The reusable network hook is not used by the contexts, which creates duplicated connectivity logic.
- The login page has a registration route, but its visible registration link is currently commented out.
- The reading page allows navigation behavior that should be reviewed when an item has not reached its repetition count.
- Ranking and streak rules should be documented and tested as explicit business rules.

These notes describe the current implementation; they are not required changes for understanding or running the application.

## 23. Quick File Map

- [`src/index.js`](src/index.js:1): React startup and service-worker registration.
- [`src/App.js`](src/App.js:1): providers, routes, and notification scheduler.
- [`src/firebase.js`](src/firebase.js:1): Firebase client initialization.
- [`src/context/`](src/context/:1): shared application state.
- [`src/pages/`](src/pages/:1): route-level screens.
- [`src/components/`](src/components/:1): reusable UI pieces.
- [`src/hooks/`](src/hooks/:1): reusable React hooks.
- [`src/utils/`](src/utils/:1): synchronization and notification utilities.
- [`src/index.css`](src/index.css:1): global styles and custom classes.
- [`public/`](public/:1): static assets, manifests, service worker, and APK.
- [`android/`](android/:1): Capacitor Android project.
- [`capacitor.config.js`](capacitor.config.js:1): native packaging configuration.
- [`tailwind.config.js`](tailwind.config.js:1): Tailwind theme and scanning configuration.
- [`netlify.toml`](netlify.toml:1): Netlify build and SPA routing configuration.
