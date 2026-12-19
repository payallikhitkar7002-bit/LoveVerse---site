import { initializeApp } from
"https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth } from
"https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { getFirestore } from
"https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// Paste your exact configuration from Firebase here
const firebaseConfig = {
    apiKey: "AIzaSyCWhmwi9RZ7dHJwRjWzvEVTG7VHMVB3gBA",
  authDomain: "loveverse-50c5a.firebaseapp.com",
  projectId: "loveverse-50c5a",
  storageBucket: "loveverse-50c5a.firebasestorage.app",
  messagingSenderId: "470589715187",
  appId: "1:470589715187:web:463deab2c697ae5b303d86",
  measurementId: "G-D01JX7P0DC"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
const auth = getAuth(app);

//Firestore Database
const db = getFirestore(app);

// Export auth
export { auth , db };