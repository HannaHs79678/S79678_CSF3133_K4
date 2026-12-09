// Get all form elements
const form = document.getElementById("joinForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const activityInput = document.getElementById("activity");

// Get progress bar elements
const progressBar = document.getElementById("progressBar");
const percentage = document.getElementById("percentage");
const message = document.getElementById("message");

// Store all required fields
const fields = [
    nameInput,
    emailInput,
    phoneInput,
    activityInput
];

// Update Progress Bar
function updateProgress() {

    let progress = 0;

    // Check each field
    fields.forEach(function(field) {

        if (field.value.trim() !== "") {
            progress += 25;
        }

    });

    // Update progress bar width
    progressBar.style.width = progress + "%";

    // Display percentage
    percentage.textContent = progress + "%";

    // Display message when all fields are completed
    if (progress === 100) {
        message.textContent = "Ready to submit!";
    } else {
        message.textContent = "";
    }

}

// Validate Form
function validateForm() {

    let valid = true;

    // Check Name
    if (nameInput.value.trim() === "") {

        document.getElementById("nameError").textContent =
            "Please enter your name.";

        nameInput.classList.add("invalid");
        nameInput.classList.remove("valid");

        valid = false;

    } else {

        document.getElementById("nameError").textContent = "";

        nameInput.classList.remove("invalid");
        nameInput.classList.add("valid");

    }

    // Check Email
    if (emailInput.value.trim() === "") {

        document.getElementById("emailError").textContent =
            "Please enter your email.";

        emailInput.classList.add("invalid");
        emailInput.classList.remove("valid");

        valid = false;

    } else if (!emailInput.validity.valid) {

        document.getElementById("emailError").textContent =
            "Please enter a valid email address.";

        emailInput.classList.add("invalid");
        emailInput.classList.remove("valid");

        valid = false;

    } else {

        document.getElementById("emailError").textContent = "";

        emailInput.classList.remove("invalid");
        emailInput.classList.add("valid");

    }

    // Check Phone Number
    if (phoneInput.value.trim() === "") {

        document.getElementById("phoneError").textContent =
            "Please enter your phone number.";

        phoneInput.classList.add("invalid");
        phoneInput.classList.remove("valid");

        valid = false;

    } else {

        document.getElementById("phoneError").textContent = "";

        phoneInput.classList.remove("invalid");
        phoneInput.classList.add("valid");

    }

    // Check Preferred Activity
    if (activityInput.value === "") {

        document.getElementById("activityError").textContent =
            "Please select your preferred activity.";

        activityInput.classList.add("invalid");
        activityInput.classList.remove("valid");

        valid = false;

    } else {

        document.getElementById("activityError").textContent = "";

        activityInput.classList.remove("invalid");
        activityInput.classList.add("valid");

    }

    return valid;

}

// Add Event Listeners to Form Fields
fields.forEach(function(field) {

    field.addEventListener("input", function() {

        validateForm();
        updateProgress();

    });

    field.addEventListener("change", function() {

        validateForm();
        updateProgress();

    });

});

// Form Submission
form.addEventListener("submit", function(event) {

    // Prevent automatic form submission
    event.preventDefault();

    // Check whether all fields are completed correctly
    if (validateForm()) {

        alert("Registration submitted successfully!");

        // Clear all form fields
        form.reset();

        // Remove validation styles
        fields.forEach(function(field) {

            field.classList.remove("valid");
            field.classList.remove("invalid");

        });

        // Clear error messages
        document.querySelectorAll(".error").forEach(function(error) {

            error.textContent = "";

        });

        // Reset progress bar
        updateProgress();

    } else {

        alert("Please complete all required fields correctly.");

    }

});

// Initial Progress
updateProgress();