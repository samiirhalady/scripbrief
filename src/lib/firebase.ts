import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyBC65-y-kLil5g_-pvvJ-NhFp3vSpO3CCY',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'nomadic-set-jx6pd.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'nomadic-set-jx6pd',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'nomadic-set-jx6pd.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '453685514016',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:453685514016:web:c235044665eb3034a15145',
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

const databaseId =
  import.meta.env.VITE_FIREBASE_DATABASE_ID || 'ai-studio-1a67b729-8299-4a41-be08-2c5a4a55aa1c';
export const db = getFirestore(firebaseApp, databaseId);
