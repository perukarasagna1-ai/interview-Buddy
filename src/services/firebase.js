import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, browserLocalPersistence, setPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported as isAnalyticsSupported } from 'firebase/analytics';

const FIREBASE_CONFIG_KEY = 'aib_firebase_config';

export function getSavedFirebaseConfig() {
  const envConfig = {
    apiKey: (import.meta.env.VITE_FIREBASE_API_KEY || '').trim(),
    authDomain: (import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '').trim(),
    projectId: (import.meta.env.VITE_FIREBASE_PROJECT_ID || '').trim(),
    storageBucket: (import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '').trim(),
    messagingSenderId: (import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '').trim(),
    appId: (import.meta.env.VITE_FIREBASE_APP_ID || '').trim(),
    measurementId: (import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || '').trim(),
  };

  if (envConfig.apiKey && envConfig.projectId && envConfig.appId) {
    return envConfig;
  }

  try {
    const raw = localStorage.getItem(FIREBASE_CONFIG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.apiKey && parsed?.projectId && parsed?.appId) return parsed;
    }
  } catch {
    // Ignore storage parse error
  }

  return null;
}

export function saveFirebaseConfig(config) {
  if (!config || !config.apiKey || !config.projectId) {
    localStorage.removeItem(FIREBASE_CONFIG_KEY);
    return;
  }
  localStorage.setItem(
    FIREBASE_CONFIG_KEY,
    JSON.stringify({
      apiKey: String(config.apiKey || '').trim(),
      authDomain: String(config.authDomain || '').trim(),
      projectId: String(config.projectId || '').trim(),
      storageBucket: String(config.storageBucket || '').trim(),
      messagingSenderId: String(config.messagingSenderId || '').trim(),
      appId: String(config.appId || '').trim(),
      measurementId: String(config.measurementId || '').trim(),
    })
  );
}

let firebaseApp = null;
let authInstance = null;
let dbInstance = null;
let analyticsInitialized = false;
let initError = null;

export function getFirebaseServices() {
  const config = getSavedFirebaseConfig();
  if (!config) {
    return {
      configured: false,
      app: null,
      auth: null,
      db: null,
      error: 'Firebase is not configured yet. Add your Firebase "Interview" project config in .env or AI & Firebase Setup.',
    };
  }

  try {
    // Ensure Firebase is initialized only once
    if (!firebaseApp) {
      firebaseApp = getApps().length > 0 ? getApp() : initializeApp(config);
    }
    if (!authInstance) {
      authInstance = getAuth(firebaseApp);
      setPersistence(authInstance, browserLocalPersistence).catch(() => {});
    }
    if (!dbInstance) {
      dbInstance = getFirestore(firebaseApp);
    }
    if (!analyticsInitialized && typeof window !== 'undefined' && config.measurementId) {
      analyticsInitialized = true;
      isAnalyticsSupported()
        .then((supported) => {
          if (supported) getAnalytics(firebaseApp);
        })
        .catch(() => {});
    }
    initError = null;
    return { configured: true, app: firebaseApp, auth: authInstance, db: dbInstance, error: null };
  } catch (err) {
    initError = err?.message || 'Failed to initialize Firebase.';
    return { configured: false, app: null, auth: null, db: null, error: initError };
  }
}

export function requireFirebase() {
  const services = getFirebaseServices();
  if (!services.configured || !services.auth || !services.db) {
    throw new Error(
      services.error ||
        'Firebase connection is not configured. Please add your Firebase project credentials in .env or AI & Firebase Setup.'
    );
  }
  return services;
}
