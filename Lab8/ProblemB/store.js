// 1. FOOTER YEAR
document.getElementById("year").textContent = new Date().getFullYear();

// 2. SHOPPING CART
let cart = [];

// Select HTML elements
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

// Bootstrap Toast
const toastElement = document.getElementById("cartToast");
const cartToast = new bootstrap.Toast(toastElement);

// 3. ADD TO CART BUTTON
const addButtons = document.querySelectorAll(".add-cart");
addButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        // Get product information
        const name = button.getAttribute("data-name");
        const price = Number(button.getAttribute("data-price"));

        // Add product to cart
        cart.push({
            name: name,
            price: price
        });

        // Update cart
        updateCart();

        // Show toast message
        document.getElementById("toastMessage").textContent = name + " added to cart successfully!";
        cartToast.show();

    });

});

// 4. UPDATE CART
function updateCart() {
    // Update cart counter
    cartCount.textContent = cart.length;

    // Clear previous cart items
    cartItems.innerHTML = "";
    let total = 0;

    // Check empty cart
    if (cart.length === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.className = "list-group-item";
        emptyItem.textContent = "Your cart is empty.";
        cartItems.appendChild(emptyItem);
    }

    // Display products
    cart.forEach(function(item) {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between";
        li.textContent = item.name + " - RM " + item.price.toFixed(2);
        cartItems.appendChild(li);
        total += item.price;
    });

    // Display total
    cartTotal.textContent = total.toFixed(2);

}

// 5. CLEAR CART
document.getElementById("clearCart").addEventListener("click", function() {
    cart = [];
    updateCart();
});

// 6. CONTACT FORM VALIDATION
const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
contactForm.addEventListener("submit", function(event) {
    // Prevent default submission
    event.preventDefault();

    // Check form validity
    if (!contactForm.checkValidity()) {
        event.stopPropagation();
        contactForm.classList.add("was-validated");
        document.getElementById("contactSuccess").classList.add("d-none");
        return;
    }

    // Show success message
    document.getElementById("contactSuccess").classList.remove("d-none");

    // Reset form
    contactForm.reset();

    contactForm.classList.remove("was-validated");

    // Scroll to success message
    document.getElementById("contactSuccess").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

// 7. RESET FORM VALIDATION
contactForm.addEventListener("reset", function() {
    contactForm.classList.remove("was-validated");
    document.getElementById("contactSuccess").classList.add("d-none");
});