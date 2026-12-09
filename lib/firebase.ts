import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCuiFJtg2DKuwd3q4aBO3vyxypg3JLPM3U",
  authDomain: "hudson-live-e2bc8.firebaseapp.com",
  projectId: "hudson-live-e2bc8",
  storageBucket: "hudson-live-e2bc8.firebasestorage.app",
  messagingSenderId: "163684826744",
  appId: "1:163684826744:web:510822f1a39bab5aaa378d",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);