import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// MDRC Nagaland University Firebase Web Configuration
export const firebaseConfig = {
  apiKey: "AIzaSyC6HL4RBJenMl4FaoKFEni8DXXpkTB1lm4",
  authDomain: "mdrc-98359.firebaseapp.com",
  projectId: "mdrc-98359",
  storageBucket: "mdrc-98359.firebasestorage.app",
  messagingSenderId: "386929581368",
  appId: "1:386929581368:web:1fb035c14f3e18d32e35cd"
};

// Initialize Firebase instance safely
export const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
