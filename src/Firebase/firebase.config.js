// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAXgIApraoSxl7dAqsx33lfyGRuTcZF60A",
  authDomain: "talentstack-1e4f1.firebaseapp.com",
  projectId: "talentstack-1e4f1",
  storageBucket: "talentstack-1e4f1.firebasestorage.app",
  messagingSenderId: "303053665811",
  appId: "1:303053665811:web:ff4d718b24b8148df4b1e6",
  measurementId: "G-2992S5G2F1",
};

// Initialize Firebase
// const analytics = getAnalytics(app);
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
