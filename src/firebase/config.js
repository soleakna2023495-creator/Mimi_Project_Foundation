// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAnlyoUoNWoVT5J0wa40xOBgsRSccEFuhk",
  authDomain: "nodejsfirebase-8854e.firebaseapp.com",
  projectId: "nodejsfirebase-8854e",
  storageBucket: "nodejsfirebase-8854e.firebasestorage.app",
  messagingSenderId: "138455846841",
  appId: "1:138455846841:web:ff65b6867692da89e43068",
  measurementId: "G-2131JY45DH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);