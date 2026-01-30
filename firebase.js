import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBKTuAjvBplS_FOoMmG4shqV-EL212xJBc",
  authDomain: "aulalink-a050b.firebaseapp.com",
  projectId: "aulalink-a050b",
  storageBucket: "aulalink-a050b.firebasestorage.app",
  messagingSenderId: "81346657460",
  appId: "1:81346657460:web:ae338f3bfb48b1806aebe1"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
