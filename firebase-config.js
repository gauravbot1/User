// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDGEa3bqX2WIhUv1-goMtPtesFFcEVmNfs",
  authDomain: "adresellee.firebaseapp.com",
  databaseURL: "https://adresellee-default-rtdb.firebaseio.com",
  projectId: "adresellee",
  storageBucket: "adresellee.firebasestorage.app",
  messagingSenderId: "427876866979",
  appId: "1:427876866979:web:e1b89aeee49a57b19bd816"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };