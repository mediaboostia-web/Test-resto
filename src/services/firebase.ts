import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Configuration Firebase
// À remplacer par vos propres identifiants Firebase
const firebaseConfig = {
  apiKey: "VOTRE_API_KEY",
  authDomain: "resto-gabon.firebaseapp.com",
  projectId: "resto-gabon",
  storageBucket: "resto-gabon.appspot.com",
  messagingSenderId: "VOTRE_MESSAGING_SENDER_ID",
  appId: "VOTRE_APP_ID"
};

// Initialisation de Firebase
const app = initializeApp(firebaseConfig);

// Initialisation de Firestore
export const db = getFirestore(app);
