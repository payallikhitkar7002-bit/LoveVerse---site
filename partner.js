import { auth, db } from "./firebase-config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
    doc,
    setDoc,
    getDoc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";


const generateBtn =
    document.getElementById("generateInvite");

const connectBtn =
    document.getElementById("connectPartner");

const copyBtn =
    document.getElementById("copyInvite");

const inviteCodeElement =
    document.getElementById("inviteCode");

const partnerCodeInput =
    document.getElementById("partnerCode");

const message =
    document.getElementById("partnerMessage");

let currentInviteCode = "";


function showMessage(text) {
    message.textContent = text;
}


// Generate a secure random invitation code

function createInviteCode() {

    const bytes = new Uint8Array(20);

    crypto.getRandomValues(bytes);

    return Array.from(bytes)
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}


// Wait for authentication

onAuthStateChanged(auth, (user) => {

    generateBtn.disabled = !user;
    connectBtn.disabled = !user;

});


// Generate invitation

generateBtn.addEventListener("click", async () => {

    const user = auth.currentUser;

    if (!user) {
        showMessage("Please log in first.");
        return;
    }

    generateBtn.disabled = true;

    try {

        const code = createInviteCode();

        await setDoc(
            doc(db, "invitations", code),
            {
                senderId: user.uid,
                status: "pending",
                acceptedBy: null
            }
        );

        currentInviteCode = code;

        inviteCodeElement.textContent = code;

        copyBtn.hidden = false;

        showMessage("💕 Invitation created successfully!");

    } catch (error) {

        console.error(error);

        showMessage(
            "Unable to create invitation: " + error.code
        );

    } finally {

        generateBtn.disabled = false;

    }

});


// Copy invitation code

copyBtn.addEventListener("click", async () => {

    if (!currentInviteCode) return;

    try {

        await navigator.clipboard.writeText(
            currentInviteCode
        );

        showMessage("💖 Invitation code copied!");

    } catch (error) {

        showMessage(
            "Please select and copy the displayed code manually."
        );

    }

});


// Accept invitation

connectBtn.addEventListener("click", async () => {

    const user = auth.currentUser;

    if (!user) {
        showMessage("Please log in first.");
        return;
    }

    const code = partnerCodeInput.value.trim().toLowerCase();

    if (!/^[a-f0-9]{40}$/.test(code)) {
        showMessage("Please enter a valid invitation code.");
        return;
    }

    connectBtn.disabled = true;

    try {

        const inviteRef = doc(
            db,
            "invitations",
            code
        );

        const inviteSnapshot =
            await getDoc(inviteRef);

        if (!inviteSnapshot.exists()) {
            showMessage("Invitation not found.");
            return;
        }

        const invitation = inviteSnapshot.data();

        if (invitation.senderId === user.uid) {

            showMessage(
                "You cannot accept your own invitation."
            );

            return;
        }

        if (invitation.status !== "pending") {

            showMessage(
                "This invitation has already been used."
            );

            return;
        }

        await updateDoc(inviteRef, {
            status: "accepted",
            acceptedBy: user.uid
        });

        showMessage(
            "💑 Invitation accepted! Shared account linking is the next step."
        );

    } catch (error) {

        console.error(error);

        showMessage(
            "Could not accept invitation: " + error.code
        );

    } finally {

        connectBtn.disabled = false;

    }

});