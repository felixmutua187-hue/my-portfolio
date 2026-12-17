// DARK MODE FEATURE

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }

});


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const feedback = document.getElementById("formFeedback");

    // Check empty fields
    if (name === "" || email === "" || message === "") {

        feedback.textContent = "Please fill in all fields.";
        return;

    }

    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        feedback.textContent = "Please enter a valid email address.";
        return;

    }

    
    // Open the user's email application
    const subject = encodeURIComponent("Portfolio Contact Message");

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message
    );

    window.location.href =
        "mailto:felixmutua187@gmail.com?subject=" +
        subject + "&body=" + body;

    contactForm.reset();

});