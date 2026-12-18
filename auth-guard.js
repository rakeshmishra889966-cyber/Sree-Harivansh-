import { initializeApp } from "https://gstatic.com";
import { getAuth, onAuthStateChanged, signOut } from "https://gstatic.com";

const firebaseConfig = {
  apiKey: "AIzaSyD1Li4MI7QpvgF14DJy4d0FDNxAiijPZWY",
  authDomain: "https://firebaseapp.com",
  projectId: "harivanshi-job-alert",
  storageBucket: "harivanshi-job-alert.firebasestorage.app",
  messagingSenderId: "173040025508",
  appId: "1:173040025508:web:5e29d8fcdd3d98594d0b31",
  measurementId: "G-Q2XHFET365"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Check which page the user is currently on
const isHomePage = window.location.pathname.endsWith("index.html") || window.location.pathname.endsWith("/");

onAuthStateChanged(auth, (user) => {
  const nav = document.querySelector("nav");

  if (user) {
    // User IS logged in: Show Logout button in menu
    if (nav && !document.getElementById("logoutBtn")) {
      const loginLink = nav.querySelector('a[href="login.html"]');
      if (loginLink) loginLink.remove();

      const logoutBtn = document.createElement("a");
      logoutBtn.href = "#";
      logoutBtn.id = "logoutBtn";
      logoutBtn.innerText = "Logout";
      logoutBtn.onclick = (e) => {
        e.preventDefault();
        signOut(auth).then(() => {
          alert("Logged out successfully.");
          window.location.href = "index.html";
        });
      };
      nav.appendChild(logoutBtn);
    }
  } else {
    // User is NOT logged in:
    if (!isHomePage) {
      // Block access to Govt, Private, and Admit pages
      alert("You have to login first using your Gmail or Phone Number to view job updates!");
      window.location.href = "login.html";
    } else {
      // On Home page, intercept clicks on protected links
      document.querySelectorAll('a[href="govt-jobs.html"], a[href="private-jobs.html"], a[href="admit-results.html"]').forEach(link => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          alert("You have to login first using your Gmail or Phone Number to open this page!");
          window.location.href = "login.html";
        });
      });
    }
  }
});
