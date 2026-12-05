// ===== SHOPPING CART =====
const cart = {};
const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total");

// Show the cart and the total
function showCart() {
    const names = Object.keys(cart);
    let total = 0;

    cartItems.innerHTML = names.length
        ? names.map(name => {
              const { price, quantity } = cart[name];
              const subtotal = price * quantity;
              total += subtotal;

              return `
                <div class="cart-item">
                    <div>
                        <strong>${name}</strong>
                        <p>₱${price} each</p>
                    </div>
                    <strong>₱${subtotal}</strong>
                    <div class="cart-buttons">
                        <button data-action="minus" data-name="${name}">-</button>
                        <span>${quantity}</span>
                        <button data-action="plus" data-name="${name}">+</button>
                        <button data-action="remove" data-name="${name}">Remove</button>
                    </div>
                </div>`;
          }).join("")
        : "<p>Your cart is empty.</p>";

    totalDisplay.textContent = total;
}

// Remove everything from the cart
function emptyCart() {
    Object.keys(cart).forEach(name => delete cart[name]);
    showCart();
}

// Add food to cart
document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", () => {
        const { name, price } = button.dataset;
        const quantity = Number(button.parentElement.querySelector(".food-quantity").value);

        if (!Number.isInteger(quantity) || quantity < 1) {
            alert("Please enter a valid quantity.");
            return;
        }

        cart[name] = cart[name] || { price: Number(price), quantity: 0 };
        cart[name].quantity += quantity;
        showCart();
    });
});

// + / - / Remove buttons inside the cart (one listener for all)
cartItems.addEventListener("click", event => {
    const { action, name } = event.target.dataset;
    if (!action) return;

    if (action === "remove") {
        delete cart[name];
    } else {
        cart[name].quantity += action === "plus" ? 1 : -1;
        if (cart[name].quantity <= 0) delete cart[name];
    }
    showCart();
});

// Clear cart
document.querySelector(".clear-button").addEventListener("click", () => {
    if (confirm("Are you sure you want to clear your cart?")) emptyCart();
});

// Place order
document.getElementById("order-form").addEventListener("submit", event => {
    event.preventDefault();

    if (!Object.keys(cart).length) {
        alert("Your cart is empty.");
        return;
    }

    alert(
        "Order placed!\n\n" +
        `Name: ${document.getElementById("customer-name").value}\n` +
        `Pickup: ${document.getElementById("pickup-time").value}\n` +
        `Total: ₱${totalDisplay.textContent}`
    );

    emptyCart();
    event.target.reset();
});


// ===== SEE MORE MENU =====
const seeMoreButton = document.getElementById("see-more-button");

seeMoreButton.addEventListener("click", () => {
    document.querySelectorAll(".extra-food").forEach(food => food.classList.toggle("show"));
    seeMoreButton.textContent =
        seeMoreButton.textContent === "See More Menu" ? "See Less" : "See More Menu";
});


// ===== SEAT RESERVATION =====
const getValue = id => document.getElementById(id).value;

document.getElementById("reservation-form").addEventListener("submit", event => {
    event.preventDefault();

    alert(
        "Reservation Request Submitted!\n\n" +
        `Name: ${getValue("reserve-name")}\n` +
        `Date: ${getValue("reserve-date")}\n` +
        `Time: ${getValue("reserve-time")}\n` +
        `Guests: ${getValue("guests")}`
    );

    event.target.reset();
});