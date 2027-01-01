
document.addEventListener("DOMContentLoaded", function () {

    // 1. Mobile Navigation Toggle
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

        });

        // Close menu after clicking a navigation link
        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });

        });
    }


    // 2. Contact Form Validation
    const contactForm = document.querySelector("#contact-form");
    const emailInput = document.querySelector("#email");
    const formMessage = document.querySelector("#form-message");

    if (contactForm && emailInput && formMessage) {

        contactForm.addEventListener("submit", function (event) {

            // Prevent page reload
            event.preventDefault();

            const email = emailInput.value.trim();

            // Validate email
            const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

            if (email === "") {

                formMessage.textContent = "Please enter your email address.";
                formMessage.className = "form-message error";
                emailInput.focus();
                return;

            }

            if (!emailPattern.test(email)) {

                formMessage.textContent = "Please enter a valid email address.";
                formMessage.className = "form-message error";
                emailInput.focus();
                return;

            }

            // Successful validation
            formMessage.textContent =
                "Thank you! Your email has been submitted successfully.";

            formMessage.className = "form-message success";

            contactForm.reset();

        });

    }

});
