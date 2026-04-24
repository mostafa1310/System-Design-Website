// ============================================================
// Firebase Client SDK Initialization
// ============================================================
// Provides: app, auth, db (Firestore), storage
// All values come from environment variables — see .env.local.example
// ============================================================

import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const getFirebaseConfig = () => {
  const envConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };

  if (
    !envConfig.apiKey &&
    typeof process !== "undefined" &&
    process.env.FIREBASE_WEBAPP_CONFIG
  ) {
    try {
      return JSON.parse(process.env.FIREBASE_WEBAPP_CONFIG);
    } catch (e) {
      console.error("Failed to parse FIREBASE_WEBAPP_CONFIG", e);
    }
  }
  return envConfig;
};

const firebaseConfig = getFirebaseConfig();

// Prevent reinitializing on hot reload in development
// Guard initializeApp with a check for apiKey to prevent crashes during build
const app =
  getApps().length === 0
    ? firebaseConfig.apiKey
      ? initializeApp(firebaseConfig)
      : null
    : getApp();

export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
export const storage = app ? getStorage(app) : null;
export default app;
