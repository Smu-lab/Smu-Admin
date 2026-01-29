// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCjWI7iNVvkrNc-yMCumf75-YKIgYb0_b8",
  authDomain: "smu-1f410.firebaseapp.com",
  databaseURL: "https://smu-1f410-default-rtdb.firebaseio.com",
  projectId: "smu-1f410",
  storageBucket: "smu-1f410.firebasestorage.app",
  messagingSenderId: "1094110819436",
  appId: "1:1094110819436:web:ab53f2fd3bc00260fd5449",
  measurementId: "G-5LXN5TCRTY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);