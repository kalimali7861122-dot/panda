import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getFirestore, 
  initializeFirestore, 
  Firestore 
} from 'firebase/firestore';
import { getAuth, signInAnonymously } from 'firebase/auth';
import appletConfig from '../../firebase-applet-config.json';

// Dedicated active Firestore database for this application
export const ACTIVE_PROJECT_ID = 'ai-studio-applet-webapp-604f3';
export const ACTIVE_DATABASE_ID = 'ai-studio-panda-751a8e9a-763a-4ec8-9ad1-14a45351c9c0';

const env = ((import.meta as unknown as { env?: Record<string, string> }).env) || {};

const firebaseConfig = {
  projectId: env.VITE_FIREBASE_PROJECT_ID || appletConfig.projectId || ACTIVE_PROJECT_ID,
  appId: env.VITE_FIREBASE_APP_ID || appletConfig.appId || "1:834477836116:web:3955dd2cfe0e7b073daac1",
  apiKey: env.VITE_FIREBASE_API_KEY || appletConfig.apiKey || "AIzaSyAB7sjhdjjoO_ja2TrEkKxuNbij6M-3ZkI",
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || appletConfig.authDomain || "ai-studio-applet-webapp-604f3.firebaseapp.com",
  firestoreDatabaseId: env.VITE_FIREBASE_DATABASE_ID || appletConfig.firestoreDatabaseId || ACTIVE_DATABASE_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || appletConfig.storageBucket || "ai-studio-applet-webapp-604f3.firebasestorage.app",
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || appletConfig.messagingSenderId || "834477836116",
  measurementId: env.VITE_FIREBASE_MEASUREMENT_ID || appletConfig.measurementId || "",
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const databaseId = firebaseConfig.firestoreDatabaseId || ACTIVE_DATABASE_ID;

// Initialize Firestore with auto-detect long polling and ignoreUndefinedProperties
// to prevent stream disconnects in iframe/preview environments
let firestoreInstance: Firestore;
try {
  firestoreInstance = initializeFirestore(app, {
    experimentalAutoDetectLongPolling: true,
    ignoreUndefinedProperties: true,
  }, databaseId);
} catch {
  firestoreInstance = getFirestore(app, databaseId);
}

export const db = firestoreInstance;
export const auth = getAuth(app);

// Attempt anonymous authentication gracefully if enabled in Firebase Console
signInAnonymously(auth).catch((error) => {
  if (error?.code !== 'auth/admin-restricted-operation') {
    console.warn("Anonymous auth skipped or not configured:", error?.message || error);
  }
});
