import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeFirestore, getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth } from 'firebase/auth';
import { firebaseAppletConfig as config } from './firebaseConfig';

const firebaseConfig = {
  apiKey: config.apiKey,
  authDomain: config.authDomain,
  projectId: config.projectId,
  storageBucket: config.storageBucket,
  messagingSenderId: config.messagingSenderId,
  appId: config.appId,
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// In standard Firebase projects (including mdrc-5af1a), the default database is (default).
const databaseId = 
  config.firestoreDatabaseId && 
  config.firestoreDatabaseId !== '(default)' && 
  !config.firestoreDatabaseId.startsWith('ai-studio-')
    ? config.firestoreDatabaseId
    : undefined;

// Initialize Firestore with ignoreUndefinedProperties and auto-detect long polling enabled for robust iframe/proxy connectivity
let firestoreDb;
const firestoreSettings = {
  ignoreUndefinedProperties: true,
  experimentalAutoDetectLongPolling: true,
};

try {
  firestoreDb = databaseId 
    ? initializeFirestore(app, firestoreSettings, databaseId)
    : initializeFirestore(app, firestoreSettings);
} catch {
  try {
    firestoreDb = databaseId ? getFirestore(app, databaseId) : getFirestore(app);
  } catch (err) {
    console.warn('Fallback standard getFirestore:', err);
    firestoreDb = getFirestore(app);
  }
}

export const db = firestoreDb;
export const storage = getStorage(app);
export const auth = getAuth(app);
export default app;
