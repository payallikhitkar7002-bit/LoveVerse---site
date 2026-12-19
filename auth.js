// Firebase imports
import { auth } from "./firebase-config.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";


// Show messages
function showMessage(id, message, type) {
    const element = document.getElementById(id);

    if (!element) return;

    element.textContent = message;
    element.className = "form-message " + type;
}


// Password show/hide
document.querySelectorAll(".toggle-password").forEach(button => {
    button.addEventListener("click", () => {
        const input = document.getElementById(button.dataset.target);

        if (!input) return;

        const isHidden = input.type === "password";
        input.type = isHidden ? "text" : "password";
        button.textContent = isHidden ? "Hide password" : "Show password";
    });
});


// Signup
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("signupName").value.trim();
        const email = document.getElementById("signupEmail").value.trim();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (name.length < 2) {
            showMessage("signupMessage", "Enter a valid name.", "error");
            return;
        }

        if (password.length < 8) {
            showMessage("signupMessage", "Use at least 8 password characters.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showMessage("signupMessage", "Passwords do not match!", "error");
            return;
        }

        const button = signupForm.querySelector('button[type="submit"]');
        button.disabled = true;

        try {
            const result = await createUserWithEmailAndPassword(
                auth, email, password
            );

            await updateProfile(result.user, {
                displayName: name
            });

            showMessage("signupMessage", "Account created!", "success");
            window.location.replace("dashboard.html");

        } catch (error) {
            console.error(error.code);

            showMessage(
                "signupMessage",
                error.code === "auth/email-already-in-use"
                    ? "This email is already registered."
                    : "Signup failed: " + error.code,
                "error"
            );
        } finally {
            button.disabled = false;
        }
    });
}


// Login
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        const button = loginForm.querySelector('button[type="submit"]');
        button.disabled = true;

        try {
            await signInWithEmailAndPassword(auth, email, password);

            window.location.replace("dashboard.html");

        } catch (error) {
            console.error(error.code);

            showMessage(
                "loginMessage",
                "Login failed. Check your email and password.",
                "error"
            );
        } finally {
            button.disabled = false;
        }
    });
}