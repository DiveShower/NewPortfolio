'use client';
import { initializeApp, getApps, getApp, FirebaseOptions } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { firebaseConfigBase } from "./firebase-config-base";

// Initialize Firebase for the client
const app = !getApps().length ? initializeApp(firebaseConfigBase) : getApp();
const db = getFirestore(app);

// Export the base config as firebaseConfig for any client-side usage that might need it
export const firebaseConfig = firebaseConfigBase;

export { app, db };
