import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD8b7p9vn8O-BfGOwJR0FX7OB9Wyjwebag",
  authDomain: "list-dc3ad.firebaseapp.com",
  projectId: "list-dc3ad",
  storageBucket: "list-dc3ad.firebasestorage.app",
  messagingSenderId: "881284135443",
  appId: "1:881284135443:web:814e47e512459b0b4d5de6",
  measurementId: "G-9NH6T8RWE1"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });