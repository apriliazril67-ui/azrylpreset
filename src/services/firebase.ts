import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

// Firebase configuration provided by user
export const firebaseConfig = {
  apiKey: "AIzaSyAcku53zbaYgiZEzz1pbj0G3pKXbIt8vo8",
  authDomain: "azryl-presey.firebaseapp.com",
  projectId: "azryl-presey",
  storageBucket: "azryl-presey.firebasestorage.app",
  messagingSenderId: "709601653919",
  appId: "1:709601653919:web:845e377b8a816d7ad3deaa",
  measurementId: "G-8VGCN2CK6F"
};

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let isFirebaseLive = false;

try {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApp();
  }
  
  if (app) {
    auth = getAuth(app);
    db = getFirestore(app);
    isFirebaseLive = true;
  }
} catch (error) {
  console.warn("Firebase initialization warning (fallback active):", error);
  isFirebaseLive = false;
}

export { app, auth, db, isFirebaseLive };

