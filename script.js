/* ========================================
   1. SELECT HTML ELEMENTS
======================================== */

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

const backToTop = document.querySelector("#back-to-top");

const currentYear = document.querySelector("#current-year");

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");


/* ========================================
   2. MOBILE NAVIGATION
======================================== */

// Open and close hamburger menu

menuToggle.addEventListener("click", function () {

    const isOpen = navMenu.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close menu when a navigation link is clicked

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});


// Close menu when Escape key is pressed

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

    }

});


// Close menu when clicking outside it

document.addEventListener("click", function (event) {

    const clickedInsideMenu = navMenu.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

    }

});

/* ========================================
   3. ACTIVE NAVIGATION LINK
======================================== */

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {

    let current = "home";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ========================================
   3. BACK TO TOP BUTTON
======================================== */

// Show button when user scrolls down

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

}, { passive: true });


// Scroll to top when button is clicked

backToTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* ========================================
   4. AUTOMATIC FOOTER YEAR
======================================== */

currentYear.textContent = new Date().getFullYear();


/* ========================================
   5. CONTACT FORM
======================================== */

contactForm.addEventListener("submit", function (event) {

    // Stop the browser from reloading the page

    event.preventDefault();


    // Check whether all required fields are valid

    if (!contactForm.checkValidity()) {

        contactForm.reportValidity();

        return;

    }


    // Display a message to the user

    formStatus.textContent =
        "Your form is filled successfully! Please note: message sending is not connected yet.";


    // Clear the form fields

    contactForm.reset();

});
