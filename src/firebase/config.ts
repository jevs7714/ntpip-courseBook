// Firebase Client SDK Configuration
// THIS FILE IS DISABLED - Using backend-only authentication via authApi.ts
// If you need to re-enable client-side Firebase, create a .env file with Firebase credentials

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Firebase configuration (optional - only used if frontend .env is configured)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || ''
};

// Only initialize if config is provided
let app: any = null;
let auth: any = null;
let db: any = null;
let storage: any = null;

// Check if Firebase credentials are configured
const isFirebaseConfigured = firebaseConfig.apiKey && firebaseConfig.projectId;

if (isFirebaseConfigured) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
  console.log('✅ Firebase Client SDK initialized');
} else {
  console.log('ℹ️ Firebase Client SDK not configured - using backend authentication only');
}

export { auth, db, storage };
export default app;
