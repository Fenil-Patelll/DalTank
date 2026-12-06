// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_STORAGE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_STORAGE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_STORAGE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_STORAGE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_STORAGE_APP_ID,
};

// Initialize Firebase
const app1 = initializeApp(firebaseConfig, "app1");
const storage = getStorage(app1);
export const db = getFirestore(app1);
export { storage };
