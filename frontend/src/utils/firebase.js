import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "intervexa-5f626.firebaseapp.com",
  projectId: "intervexa-5f626",
  storageBucket: "intervexa-5f626.firebasestorage.app",
  messagingSenderId: "29121510919",
  appId: "1:29121510919:web:7f349fb56541e3535ab4a2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const provider = new GoogleAuthProvider()

export {auth, provider}