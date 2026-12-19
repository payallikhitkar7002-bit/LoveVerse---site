// ======================================
// LOVEVERSE COUPLES CONNECTION
// ======================================

import { auth, db } from "./firebase-config.js";

import {
    doc,
    getDoc,
    setDoc
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";


// ======================================
// HTML ELEMENTS
// ======================================

const coupleCodeInput =
    document.getElementById("coupleCode");

const createCoupleBtn =
    document.getElementById("createCouple");

const openCoupleBtn =
    document.getElementById("openCouple");

const coupleMessage =
    document.getElementById("coupleMessage");

const connectedCouple =
    document.getElementById("connectedCouple");

const coupleStatus =
    document.getElementById("coupleStatus");

const couplePartner1 =
    document.getElementById("couplePartner1");

const couplePartner2 =
    document.getElementById("couplePartner2");


// ======================================
// DISPLAY MESSAGE
// ======================================

function showCoupleMessage(text) {

    coupleMessage.textContent = text;

}


// ======================================
// GET INVITATION CODE
// ======================================

function getCode() {

    const code =
        coupleCodeInput.value.trim().toLowerCase();

    if (!/^[a-f0-9]{40}$/.test(code)) {

        showCoupleMessage(
            "Please enter a valid invitation code."
        );

        return null;
    }

    return code;
}


// ======================================
// DISPLAY CONNECTED COUPLE
// ======================================

function displayCouple(data) {

    connectedCouple.hidden = false;

    coupleStatus.textContent =
        "Connection Status: " + data.status;

    couplePartner1.textContent =
        "Partner 1 ID: " + data.partner1;

    couplePartner2.textContent =
        "Partner 2 ID: " + data.partner2;

}


// ======================================
// CREATE SHARED SPACE
// ======================================

createCoupleBtn.addEventListener(
    "click",
    async () => {

        const user = auth.currentUser;

        if (!user) {

            showCoupleMessage("Please log in first.");
            return;
        }

        const code = getCode();

        if (!code) return;

        createCoupleBtn.disabled = true;

        try {

            const invitationRef = doc(
                db,
                "invitations",
                code
            );

            const invitationSnapshot =
                await getDoc(invitationRef);

            if (!invitationSnapshot.exists()) {

                showCoupleMessage(
                    "Invitation not found."
                );

                return;
            }

            const invitation =
                invitationSnapshot.data();

            if (invitation.status !== "accepted") {

                showCoupleMessage(
                    "Invitation hasn't been accepted yet."
                );

                return;
            }

            if (invitation.acceptedBy !== user.uid) {

                showCoupleMessage(
                    "Only the account that accepted the invitation can create this shared space."
                );

                return;
            }

            const coupleRef = doc(
                db,
                "couples",
                code
            );

            const coupleData = {

                partner1: invitation.senderId,

                partner2: invitation.acceptedBy,

                status: "connected"

            };

            await setDoc(
                coupleRef,
                coupleData
            );

            displayCouple(coupleData);

            showCoupleMessage(
                "💖 Your shared LoveVerse has been created!"
            );

        } catch (error) {

            console.error(error);

            showCoupleMessage(
                "Unable to create shared space: " + error.code
            );

        } finally {

            createCoupleBtn.disabled = false;

        }

    }
);


// ======================================
// OPEN EXISTING SHARED SPACE
// ======================================

openCoupleBtn.addEventListener(
    "click",
    async () => {

        const user = auth.currentUser;

        if (!user) {

            showCoupleMessage("Please log in first.");
            return;
        }

        const code = getCode();

        if (!code) return;

        openCoupleBtn.disabled = true;

        try {

            const coupleRef = doc(
                db,
                "couples",
                code
            );

            const coupleSnapshot =
                await getDoc(coupleRef);

            if (!coupleSnapshot.exists()) {

                showCoupleMessage(
                    "Shared space does not exist yet."
                );

                return;
            }

            const coupleData =
                coupleSnapshot.data();

            if (
                coupleData.partner1 !== user.uid &&
                coupleData.partner2 !== user.uid
            ) {

                showCoupleMessage(
                    "You are not a member of this shared space."
                );

                return;
            }

            displayCouple(coupleData);

            showCoupleMessage(
                "💕 Welcome to your shared LoveVerse!"
            );

        } catch (error) {

            console.error(error);

            showCoupleMessage(
                "Unable to open shared space: " + error.code
            );

        } finally {

            openCoupleBtn.disabled = false;

        }

    }
);