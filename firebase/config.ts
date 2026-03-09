import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

export const firebaseConfig = {
  apiKey: "AIzaSyBNt7TakKVGS1VZTz4ya9kf2-gkAUzXq5k",
  authDomain: "webdashboardptapt.firebaseapp.com",
  projectId: "webdashboardptapt",
  storageBucket: "webdashboardptapt.firebasestorage.app",
  messagingSenderId: "383764904540",
  appId: "1:383764904540:web:f57fcff5dfa1aee8e20499"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);