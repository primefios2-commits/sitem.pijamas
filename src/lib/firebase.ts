import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

const firebaseConfig = {
  projectId: "secure-works-598sv",
  appId: "1:952569737634:web:8158e1f162b24859eac2fb",
  apiKey: "AIzaSyD4kYg_XYQUuhcbVoWGpsFSlvJybU1BGwM",
  authDomain: "works-598sv.firebaseapp.com",
  storageBucket: "secure-works-598sv.firebasestorage.app",
  messagingSenderId: "952569737634",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const db = getFirestore(app, "ai-studio-squeropijamasfbr-08503c12-fb0f-4c7a-83fa-c3fc18363f62");
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error("Error signing in with Google", error);
    throw error;
  }
};

export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Error signing out", error);
    throw error;
  }
};
