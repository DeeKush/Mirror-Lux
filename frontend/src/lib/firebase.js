import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

const readEnv = (key) => {
    const value = import.meta.env[key];
    if (!value) return "";
    return String(value)
        .trim()
        .replace(/,$/, "")
        .replace(/^['\"]|['\"]$/g, "")
        .trim();
};

// Real Firebase config loaded securely from .env
const firebaseConfig = {
    apiKey: readEnv("VITE_FIREBASE_API_KEY"),
    authDomain: readEnv("VITE_FIREBASE_AUTH_DOMAIN"),
    projectId: readEnv("VITE_FIREBASE_PROJECT_ID"),
    storageBucket: readEnv("VITE_FIREBASE_STORAGE_BUCKET"),
    messagingSenderId: readEnv("VITE_FIREBASE_MESSAGING_SENDER_ID"),
    appId: readEnv("VITE_FIREBASE_APP_ID"),
    measurementId: readEnv("VITE_FIREBASE_MEASUREMENT_ID"),
};

const hasCoreFirebaseConfig = Boolean(
    firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId,
);

if (!hasCoreFirebaseConfig) {
    console.warn("Firebase configuration is missing or incomplete. Check your .env file.");
}

// Initialize Firebase App safely. Missing/invalid config should not crash the whole app.
let appInstance = null;
if (hasCoreFirebaseConfig) {
    try {
        appInstance = initializeApp(firebaseConfig);
    } catch (error) {
        console.error("Firebase initialization failed:", error);
        appInstance = null;
    }
}
export const app = appInstance;

// Initialize Firebase Services
let googleProviderInstance = null;
if (app) {
    googleProviderInstance = new GoogleAuthProvider();
    googleProviderInstance.addScope('email');
    googleProviderInstance.addScope('profile');
    googleProviderInstance.setCustomParameters({ prompt: 'select_account' });
}
export const googleProvider = googleProviderInstance;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
export const storage = app ? getStorage(app) : null;

// Analytics (only runs in the browser, not during SSR)
let analyticsInstance = null;

if (app && typeof window !== "undefined" && firebaseConfig.measurementId) {
    try {
        analyticsInstance = getAnalytics(app);
    } catch {
        analyticsInstance = null;
    }
}

export const analytics = analyticsInstance;
