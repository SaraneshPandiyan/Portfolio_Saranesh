
// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Your Firebase config (PASTE YOUR OWN HERE)
const firebaseConfig = {
   apiKey: "AIzaSyAn4cCSj799e5CyMQ9ZK7oXUhfRCcsrNVw",
    authDomain: "portfolio-e6f67.firebaseapp.com",
    projectId: "portfolio-e6f67",
    storageBucket: "portfolio-e6f67.firebasestorage.app",
    messagingSenderId: "353679723809",
    appId: "1:353679723809:web:0868c59f55e58515140260"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Form Submit Logic
const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  try {
    await addDoc(collection(db, "contacts"), {
      name: name,
      email: email,
      message: message,
      createdAt: new Date()
    });

    alert("Message Sent Successfully ✅");
    form.reset();
  } catch (error) {
    alert("Error sending message ❌");
    console.error(error);
  }
});