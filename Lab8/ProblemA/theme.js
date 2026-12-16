
// 1. Display current year in footer
document.getElementById("year").textContent =
    new Date().getFullYear();


// 2. Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function() {

        const navbar = document.getElementById("navbarMenu");

        if (navbar.classList.contains("show")) {

            const menu = bootstrap.Collapse.getOrCreateInstance(navbar);
            menu.hide();

        }

    });

});


// 3. Booking Form Validation
const bookingForm = document.getElementById("bookingForm");

const checkInDate = document.getElementById("date");

const successMessage = document.getElementById("successMessage");


// Set minimum check-in date to today
function setMinimumDate() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");

    checkInDate.min = `${year}-${month}-${day}`;

}

setMinimumDate();


// Validate booking form
bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Check check-in date
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(checkInDate.value + "T00:00:00");

    if (!checkInDate.value || selectedDate < today) {

        checkInDate.setCustomValidity("Invalid check-in date");

    } else {

        checkInDate.setCustomValidity("");

    }


    // Check form validity
    if (!bookingForm.checkValidity()) {

        event.stopPropagation();

        bookingForm.classList.add("was-validated");

        successMessage.classList.add("d-none");

        return;

    }


    // Show success message
    successMessage.classList.remove("d-none");

    bookingForm.classList.remove("was-validated");


    // Reset form
    bookingForm.reset();

    setMinimumDate();


    // Scroll to success message
    successMessage.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

});


// 4. Reset validation when form is cleared
bookingForm.addEventListener("reset", function() {

    bookingForm.classList.remove("was-validated");

    successMessage.classList.add("d-none");

    checkInDate.setCustomValidity("");

});
