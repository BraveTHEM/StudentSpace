// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAHxWhXuP4FA1jhdt3-owozD3P-HGFbzq8",
  authDomain: "studentspace-c0855.firebaseapp.com",
  projectId: "studentspace-c0855",
  storageBucket: "studentspace-c0855.firebasestorage.app",
  messagingSenderId: "978053011081",
  appId: "1:978053011081:web:5115601795a79e58229858"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);