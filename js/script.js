
// Coffee Search Function
function searchCoffee() {
    let input = document.getElementById("coffeeSearch");

    if (!input) return;

    let filter = input.value.toLowerCase();
    let cards = document.querySelectorAll(".coffee-card");

    cards.forEach(function(card) {
        let heading = card.querySelector("h3");

        if (!heading) return;

        let name = heading.textContent.toLowerCase();

        card.style.display = name.includes(filter)
            ? ""
            : "none";
    });
}


// Shopping Cart Function
function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to your cart!");
}


// Display Shopping Cart
function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartItems = document.getElementById("cartItems");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your shopping cart is empty.</p>";
    }

    cart.forEach(function(item, index) {

        let quantity = item.quantity || 1;
        let subtotal = item.price * quantity;

        total += subtotal;

        cartItems.innerHTML += `
            <div class="cart-item">
                <h3>${item.name}</h3>

                <p>Price: ${item.price.toLocaleString()} MMK</p>

                <p>Subtotal: ${subtotal.toLocaleString()} MMK</p>

                <button onclick="changeQuantity(${index}, -1)">-</button>

                <span>${quantity}</span>

                <button onclick="changeQuantity(${index}, 1)">+</button>

                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    let totalPrice = document.getElementById("totalPrice");

    if (totalPrice) {
        totalPrice.textContent =
            "Total: " + total.toLocaleString() + " MMK";
    }
}


// Change Quantity
function changeQuantity(index, amount) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (!cart[index]) return;

    cart[index].quantity =
        (cart[index].quantity || 1) + amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}


// Remove Products
function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}


// Checkout
function checkout() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
    } else {
        alert("Thank you! Your order has been placed.");

        localStorage.removeItem("cart");

        displayCart();
    }
}


// Coffee Subscription
function subscribe(plan) {
    alert(
        "Thank you for choosing our " +
        plan +
        "! Your subscription selection has been received."
    );
}


// Automatically Display Cart
displayCart();
