'use client';
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// IMPORTANT: Replace this with your actual Firebase config
const firebaseConfig = {
  "projectId": "padillaflportfolio",
  "storageBucket": "padillaflportfolio.firebasestorage.app",
  "apiKey": "AIzaSyBlFprqnhnsvLCGbvN4Nkptdct4uzFvJek",
  "authDomain": "padillaflportfolio.firebaseapp.com",
  "messagingSenderId": "1007034787096",
  "appId": "1:1007034787096:web:c8b9f2880a82f41061aa6d"
};
// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { app, db };
