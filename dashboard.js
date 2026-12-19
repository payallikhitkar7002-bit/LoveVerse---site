import { auth } from "./firebase-config.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const dashboard = document.getElementById("dashboard");
const loading = document.getElementById("loading");
const username = document.getElementById("username");
const logoutBtn = document.getElementById("logoutBtn");

onAuthStateChanged(auth, (user) => {
    if (!user) {
        window.location.replace("login.html");
        return;
    }

    username.textContent =
        user.displayName || user.email || "Friend";

    loading.hidden = true;
    dashboard.hidden = false;
});

logoutBtn.addEventListener("click", async () => {
    try {
        await signOut(auth);
        window.location.replace("login.html");
    } catch (error) {
        console.error("Logout failed:", error);
        alert("Logout failed. Please try again.");
    }
});