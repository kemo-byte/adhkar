// src/firebase.js
// ─────────────────────────────────────────────────────────────
// Firebase initialisation.
// Replace the firebaseConfig values with YOUR project's config
// from: Firebase Console → Project Settings → Your Apps → SDK setup
// ─────────────────────────────────────────────────────────────
import { initializeApp } from 'firebase/app';
import { getFirestore }  from 'firebase/firestore';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FB_API_KEY            || "YOUR_API_KEY",
  authDomain: process.env.REACT_APP_FB_AUTH_DOMAIN || "",
   projectId: process.env.REACT_APP_FB_PROJECT_ID|| "",
  storageBucket: process.env.REACT_APP_FB_STORAGE_BUCKET|| "",
  messagingSenderId: process.env.REACT_APP_FB_MESSAGING_SENDER_ID|| "",
  appId: process.env.REACT_APP_FB_APP_ID || ""

};

// Initialize Firebase
const app  = initializeApp(firebaseConfig);
export const db             = getFirestore(app);
export const auth           = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export default app;
