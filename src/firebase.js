/*
  firebase.js
  - Firebase config using modular SDK v9+
  - Exports: app, db, storage, ts (serverTimestamp)
*/

import { initializeApp } from 'firebase/app';
import { getFirestore, serverTimestamp } from 'firebase/firestore';

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBx4ec5z6atamjC4pQtWr4NSy5TUXJYvyE",
  authDomain: "lost-and-found-6cc3c.firebaseapp.com",
  projectId: "lost-and-found-6cc3c",
  storageBucket: "lost-and-found-6cc3c.firebasestorage.app",
  messagingSenderId: "776409612804",
  appId: "1:776409612804:web:13834ced833c65941bab51",
  measurementId: "G-R91E08LEW9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore database
export const db = getFirestore(app);

// Server timestamp helper
export const ts = serverTimestamp;

export default app;
