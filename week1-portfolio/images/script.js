// Wait until the DOM content is loaded to ensure all form elements exist
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function (event) {
        // Prevent the default browser page reload on submit
        event.preventDefault();

        // Fetch inputs
        const nameInput = document.getElementById("name").value.trim();
        const emailInput = document.getElementById("email").value.trim();
        const messageInput = document.getElementById("message").value.trim();

        // Target error elements
        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const messageError = document.getElementById("messageError");
        const successMsg = document.getElementById("successMsg");

        // Reset error text and status flags
        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        successMsg.textContent = "";
        let isValid = true;

        // 1. Full Name Validation
        if (nameInput === "") {
            nameError.textContent = "Name field cannot be left blank.";
            isValid = false;
        }

        // 2. Email Validation using regular expression rules
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput === "") {
            emailError.textContent = "Email field cannot be left blank.";
            isValid = false;
        } else if (!emailRegex.test(emailInput)) {
            emailError.textContent = "Please provide a valid email format (e.g., user@example.com).";
            isValid = false;
        }

        // 3. Message Textarea Validation
        if (messageInput === "") {
            messageError.textContent = "Message field cannot be left blank.";
            isValid = false;
        }

        // If all validation rules pass, simulate successful action
        if (isValid) {
            successMsg.textContent = "Form submitted successfully! Thank you.";
            form.reset(); // Wipe all fields clean
        }
    });
});