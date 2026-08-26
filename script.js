/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (navMenu.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
});


/* Close mobile menu when clicking a link */

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* =========================================
   NAVBAR ON SCROLL
========================================= */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});


/* =========================================
   MENU FILTER
========================================= */

const categoryButtons = document.querySelectorAll(".category-btn");
const menuCards = document.querySelectorAll(".menu-card");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        /* Remove active class */
        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        /* Add active class to clicked button */
        button.classList.add("active");

        const category = button.dataset.category;

        menuCards.forEach(card => {

            const cardCategory = card.dataset.category;

            if (category === "all" || category === cardCategory) {

                card.style.display = "block";

                setTimeout(() => {
                    card.style.opacity = "1";
                }, 10);

            } else {

                card.style.opacity = "0";

                setTimeout(() => {
                    card.style.display = "none";
                }, 200);

            }

        });

    });

});


/* =========================================
   RESERVATION MODAL
========================================= */

const reservationBtn = document.getElementById("reservationBtn");
const reservationModal = document.getElementById("reservationModal");
const modalClose = document.getElementById("modalClose");

const navReservationBtn = document.querySelector(".nav-btn");


/* Open modal */

function openReservationModal() {

    reservationModal.classList.add("show");

    document.body.classList.add("modal-open");

}


/* Close modal */

function closeReservationModal() {

    reservationModal.classList.remove("show");

    document.body.classList.remove("modal-open");

}


/* Reservation CTA */

reservationBtn.addEventListener("click", openReservationModal);


/* Navbar reservation */

navReservationBtn.addEventListener("click", (event) => {

    event.preventDefault();

    openReservationModal();

});


/* Close button */

modalClose.addEventListener("click", closeReservationModal);


/* Close when clicking outside */

reservationModal.addEventListener("click", (event) => {

    if (event.target === reservationModal) {
        closeReservationModal();
    }

});


/* Close with Escape */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeReservationModal();
    }

});


/* =========================================
   RESERVATION FORM
========================================= */

const reservationForm = document.getElementById("reservationForm");
const successMessage = document.getElementById("successMessage");

reservationForm.addEventListener("submit", (event) => {

    event.preventDefault();

    /* Hide form */
    reservationForm.style.display = "none";

    /* Show success message */
    successMessage.classList.add("show");

});


/* =========================================
   SET MINIMUM RESERVATION DATE
========================================= */

const dateInput = document.getElementById("date");

const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

const todayFormatted = `${year}-${month}-${day}`;

dateInput.min = todayFormatted;


/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(
    ".about-content, .about-images, .menu-card, .review-card, .location-info, .map-box"
);

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("revealed");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.1
    }
);

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(25px)";
    element.style.transition = "opacity 0.7s ease, transform 0.7s ease";

    revealObserver.observe(element);

});


/* Add revealed styling dynamically */

const revealStyle = document.createElement("style");

revealStyle.textContent = `
    .revealed {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;

document.head.appendChild(revealStyle);


/* =========================================
   CURRENT YEAR IN FOOTER
========================================= */

const footerYear = document.querySelector(".footer-bottom p");

if (footerYear) {

    footerYear.innerHTML =
        `© ${new Date().getFullYear()} Luna Café. All rights reserved.`;

}