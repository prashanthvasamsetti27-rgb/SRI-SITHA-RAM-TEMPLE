
// Contact form message
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        document.getElementById("message").textContent =
            "Thank you! Your message form was submitted.";

        contactForm.reset();
    });
}

// Display current year
document.querySelectorAll("footer p").forEach(function(footer) {
    footer.innerHTML = footer.innerHTML.replace(
        "2026",
        new Date().getFullYear()
    );
});
