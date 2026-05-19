import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import appConfig from "../../app-config.json";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || appConfig.firebase.apiKey,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || appConfig.firebase.authDomain,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || appConfig.firebase.projectId,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || appConfig.firebase.storageBucket,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || appConfig.firebase.messagingSenderId,
  appId: import.meta.env.VITE_FIREBASE_APP_ID || appConfig.firebase.appId
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Use specific databaseId if provided in config, otherwise default
const databaseId = appConfig.firebase.firestoreDatabaseId || "(default)";
export const db = getFirestore(app, databaseId);
