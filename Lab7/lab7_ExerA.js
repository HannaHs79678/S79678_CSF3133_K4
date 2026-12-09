// Slideshow
let slideIndex = 0;
function showSlides() {
    //Error 3 (Line 39): Change slides to slide
    let slides = document.getElementsByClassName("slide");
    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to the next slide
    slideIndex++;
    //Error 4 (Line 44): Correct slideshow index condition
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display the current slide
    //Error 5 (Line 45): Use slideIndex - 1
    slides[slideIndex - 1].style.display = "block";

    //Error 6 (Line 46): Remove parentheses from showSlides in setTimeout
    // Repeat slideshow every 3 seconds
    setTimeout(showSlides, 3000);
}
showSlides();

// Volunteer Progress Bar
let progress = 0;
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const bar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const message = document.getElementById("message");

// Update progress bar
function updateProgress() {
    bar.style.width = progress + "%";
    percentage.textContent = progress + "%";
    if (progress === 100) {
        message.textContent = "Registration full!";
        joinButton.disabled = true;
    } else {
        message.textContent = "";
        joinButton.disabled = false;
    }
}

//Error 7 (Line 51): Change Join to join because IDs are case-sensitive
//Error 8 (Line 54): Add percentage unit and limit progress to 100%
// Join button event
joinButton.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        updateProgress();
    }
});

// Reset button event
resetButton.addEventListener("click", function () {
    progress = 0;
    updateProgress();

});

//Error 9 (Line 58): Add dot before collapsible selector
//Error 10 (Line 61): Change assignment to comparison
//Error 11: Use querySelectorAll for independent FAQ sections

// FAQ Collapsible Sections
const buttons = document.querySelectorAll(".collapsible");
buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = this.nextElementSibling;
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });

});