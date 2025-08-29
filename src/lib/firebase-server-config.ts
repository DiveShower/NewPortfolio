import { initializeApp, getApps, getApp, FirebaseOptions } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { firebaseConfigBase } from "./firebase-config-base";

// Initialize Firebase for the server
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfigBase);
} else {
  app = getApp();
}

const db = getFirestore(app);

export { db };
