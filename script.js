// =================================
// 1. WEBSITE LOADED
// =================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("💕 Welcome to LoveNest!");

    createFloatingHearts();
    setupBunnyInteraction();
    setupScrollAnimations();
    setupButtonEffects();
    setupNavigation();

});


// =================================
// 2. FLOATING HEARTS
// =================================

function createFloatingHearts() {

    const heartContainer = document.createElement("div");

    heartContainer.className = "heart-container";

    heartContainer.setAttribute("aria-hidden", "true");

    document.body.appendChild(heartContainer);

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) {
        return;
    }

    const hearts = ["💗", "💕", "💖", "💘", "❤️"];

    function generateHeart() {

        const heart = document.createElement("span");

        heart.className = "floating-heart";

        heart.textContent =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            Math.random() * 15 + 15 + "px";

        heart.style.animationDuration =
            Math.random() * 3 + 4 + "s";

        heartContainer.appendChild(heart);

        heart.addEventListener("animationend", () => {
            heart.remove();
        });

    }

    // Generate one heart every 900 milliseconds

    setInterval(generateHeart, 900);

}


// =================================
// 3. INTERACTIVE BUNNIES
// =================================

function setupBunnyInteraction() {

    const bunny = document.querySelector(".cute-characters");

    if (!bunny) return;

    bunny.style.cursor = "pointer";
    bunny.setAttribute("role", "button");
    bunny.setAttribute("tabindex", "0");
    bunny.setAttribute(
        "aria-label",
        "Click to send love"
    );

    function sendBunnyLove() {

        const originalText = "🐰 💗 🐰";

        bunny.textContent = "🐰 💖 😍 🐰";

        setTimeout(() => {
            bunny.textContent = originalText;
        }, 1200);

    }

    bunny.addEventListener("click", sendBunnyLove);

    bunny.addEventListener("keydown", (event) => {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            sendBunnyLove();
        }

    });

}


// =================================
// 4. SCROLL ANIMATIONS
// =================================

function setupScrollAnimations() {

    const cards = document.querySelectorAll(".feature-card");

    if (!("IntersectionObserver" in window)) return;

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) {
        return;
    }

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }

    );

    cards.forEach((card) => {

        card.classList.add("hidden-card");

        observer.observe(card);

    });

}


// =================================
// 5. BUTTON HEART EFFECT
// =================================

function setupButtonEffects() {

    const buttons = document.querySelectorAll(
        ".get-started, .signup-btn"
    );

    buttons.forEach((button) => {

        button.addEventListener("click", (event) => {

            if (window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches) {
                return;
            }

            const heart = document.createElement("span");

            heart.textContent = "💖";

            heart.className = "click-heart";

            const rect = button.getBoundingClientRect();

            heart.style.left =
                rect.left + rect.width / 2 + "px";

            heart.style.top =
                rect.top + rect.height / 2 + "px";

            document.body.appendChild(heart);

            heart.addEventListener("animationend", () => {
                heart.remove();
            });

        });

    });

}


// =================================
// 6. NAVIGATION INTERACTIONS
// =================================

function setupNavigation() {

    const links = document.querySelectorAll(
        ".navbar nav a"
    );

    links.forEach((link) => {

        link.addEventListener("click", () => {

            links.forEach((item) => {
                item.classList.remove("active-link");
            });

            link.classList.add("active-link");

        });

    });

}
