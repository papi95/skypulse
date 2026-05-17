import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  onAuthStateChanged,
  type User as FirebaseUser,
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAzUKuaqaY0qPFqXJOuk4cB3XSky9oXWwM",
  authDomain: "skypulse-2a378.firebaseapp.com",
  projectId: "skypulse-2a378",
  storageBucket: "skypulse-2a378.firebasestorage.app",
  messagingSenderId: "31858745305",
  appId: "1:31858745305:web:cf817bfa3648fcf23c83c8",
  measurementId: "G-JW1FGW2PRX"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();

// Try popup first, fall back to redirect if popup is blocked
export async function signInWithGoogle(): Promise<FirebaseUser> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (err: any) {
    // If popup blocked or unauthorized, try redirect
    if (err?.code === 'auth/popup-blocked' || err?.code === 'auth/unauthorized-domain') {
      await signInWithRedirect(auth, googleProvider);
      // This won't return — page redirects to Google then back
      throw new Error('Redirecting to Google...');
    }
    throw err;
  }
}

// Check for redirect result on page load (for redirect flow)
export async function checkRedirectResult(): Promise<FirebaseUser | null> {
  try {
    const result = await getRedirectResult(auth);
    return result?.user || null;
  } catch {
    return null;
  }
}

export async function firebaseSignOut(): Promise<void> {
  await signOut(auth);
}

export function onAuthChange(callback: (user: FirebaseUser | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}

export type { FirebaseUser };
