import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth, signInAnonymously } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyADpMfJb44CM2w-SJHmD-9LfqyRYBpybMw",
  authDomain: "gen-lang-client-0565397110.firebaseapp.com",
  projectId: "gen-lang-client-0565397110",
  storageBucket: "gen-lang-client-0565397110.firebasestorage.app",
  messagingSenderId: "694728230180",
  appId: "1:694728230180:web:1b6f9b26aa44105138dfb1"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Ensure anonymous authentication for seamless checkout
signInAnonymously(auth).catch((error) => {
  console.error("Anonymous auth error:", error);
});

