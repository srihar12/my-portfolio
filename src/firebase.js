// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDB-Rcwvjjnw68lwtxPvtwiGevALjz-VoI",
  authDomain: "smart-buses-tracking.firebaseapp.com",
  projectId: "smart-buses-tracking",
  storageBucket: "smart-buses-tracking.firebasestorage.app",
  messagingSenderId: "618216249003",
  appId: "1:618216249003:web:ef9f67b55ac77e5d3f09ee",
  measurementId: "G-5V785ZWKDZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);