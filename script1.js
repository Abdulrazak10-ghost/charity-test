import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-analytics.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
import {
  getFirestore,
  setDoc,
  doc,
  getDoc,
  updateDoc,
  arrayUnion,
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

// 🔧 Firebase Config

  const firebaseConfig = {
  apiKey: "AIzaSyBsOkqgUSEKRis-ygZ42WuuDO7MbCo1sa4",
  authDomain: "empowement-f101c.firebaseapp.com",
  projectId: "empowement-f101c",
  storageBucket: "empowement-f101c.appspot.com", // ✅ corrected bucket name
  messagingSenderId: "565722025172",
  appId: "1:565722025172:web:8cd0d29bb3b100da85ff41",
  measurementId: "G-QLBQ6T63DH"
};
// 🚀 Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

// 📝 Sign Up Logic with Auto-Login
document.getElementById("SignUpform").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("signup-name").value;
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;
  const phone = document.getElementById("number").value;

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    await setDoc(doc(db, "users", user.uid), {
      name: name,
      email: email,
      phone: phone,

    });

    document.getElementById("msg").innerText = "Account created! Redirecting...";
    setTimeout(() => window.location.href = "homepage.html", 1500);
  } catch (error) {
    document.getElementById("msg").innerText = error.message;
  }
});

// 🔐 Login Logic
document.getElementById("LoginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    document.getElementById("msg").innerText = "Login successful! Redirecting...";
    setTimeout(() => window.location.href = "homepage.html", 1500);
  } catch (error) {
    document.getElementById("msg").innerText = error.message;
  }
});