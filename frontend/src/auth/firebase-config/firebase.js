// Import the functions you need from the SDKs you need
import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { initializeApp } from "@firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCOO5W5WOOcgR5SbMo3FYoAs1SCQtLZGVs",
  authDomain: "ssww-krushisetu-auth.firebaseapp.com",
  projectId: "ssww-krushisetu-auth",
  storageBucket: "ssww-krushisetu-auth.firebasestorage.app",
  messagingSenderId: "117191189054",
  appId: "1:117191189054:web:7652de663a3cf66e83e76f",
  measurementId: "G-XRRKVFTC4F",
};
firebase.initializeApp(firebaseConfig);

const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Google Auth Provider
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };
export default firebase;
