import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  initializeFirestore, 
  getFirestore, 
  persistentLocalCache, 
  persistentMultipleTabManager 
} from 'firebase/firestore';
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

// In Firebase projects with custom provisioned database ID
const databaseId = 
  config.firestoreDatabaseId && 
  config.firestoreDatabaseId !== '(default)'
    ? config.firestoreDatabaseId
    : undefined;

// Initialize Firestore with robust persistence and iframe-compatible settings
let firestoreDb;
try {
  const firestoreSettings = {
    ignoreUndefinedProperties: true,
    experimentalForceLongPolling: true,
    localCache: persistentLocalCache({
      tabManager: persistentMultipleTabManager()
    })
  };

  firestoreDb = databaseId 
    ? initializeFirestore(app, firestoreSettings, databaseId)
    : initializeFirestore(app, firestoreSettings);
} catch {
  try {
    firestoreDb = databaseId ? getFirestore(app, databaseId) : getFirestore(app);
  } catch (err) {
    console.warn('Fallback getFirestore:', err);
    firestoreDb = getFirestore(app);
  }
}

export const db = firestoreDb;
export const storage = getStorage(app);
export const auth = getAuth(app);
export default app;
