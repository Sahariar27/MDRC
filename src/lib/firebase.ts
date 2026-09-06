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

// Initialize Firestore with ignoreUndefinedProperties enabled so any optional/undefined values don't fail writes
let firestoreDb;
try {
  firestoreDb = initializeFirestore(app, {
    ignoreUndefinedProperties: true
  }, config.firestoreDatabaseId || undefined);
} catch {
  firestoreDb = getFirestore(app, config.firestoreDatabaseId || undefined);
}

export const db = firestoreDb;
export const storage = getStorage(app);
export const auth = getAuth(app);
export default app;
