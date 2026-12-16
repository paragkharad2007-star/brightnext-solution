// Mobile 3-Line Menu Toggle
const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");

if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = primaryNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            primaryNav.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// Contact Form Handling (Formspree AJAX Submission)
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const status = document.getElementById("status");
        const submitBtn = document.getElementById("submit-btn");
        const formData = new FormData(contactForm);

        submitBtn.disabled = true;
        submitBtn.innerText = "Sending...";
        status.style.color = "#475569";
        status.innerText = "Sending your message...";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            });

            const result = await response.json();

            if (response.ok) {
                status.style.color = "#0d9488";
                status.innerText = "Thank you! Your message has been sent.";
                contactForm.reset();
            } else {
                status.style.color = "#dc2626";
                if (result.errors && Array.isArray(result.errors)) {
                    status.innerText = result.errors.map((err) => err.message).join(", ");
                } else {
                    status.innerText = "Oops! There was a problem submitting your form.";
                }
            }
        } catch (error) {
            status.style.color = "#dc2626";
            status.innerText = "Network error. Please check your internet connection and try again.";
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerText = "Send Message";
        }
    });
}

// Clickable Service Cards (ignoring clicks on WhatsApp / Call Now buttons)
document.querySelectorAll(".service-card[data-href]").forEach((card) => {
    card.addEventListener("click", (event) => {
        if (event.target.closest(".action-btn")) {
            return;
        }
        window.location.href = card.dataset.href;
    });

    card.addEventListener("keydown", (event) => {
        if ((event.key === "Enter" || event.key === " ") && !event.target.closest(".action-btn")) {
            event.preventDefault();
            window.location.href = card.dataset.href;
        }
    });
});