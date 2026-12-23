
const CART_KEY = "ewc_cart";

function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function renderCart() {
    const container = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");
    const countElement = document.getElementById("cart-count");

    const cart = getCart();

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
        totalElement.textContent = "$0.00";
        countElement.textContent = "0";
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img
                src="images/watches/${item.image || ""}"
                alt="${item.name}"
                class="cart-product-image"
                onerror="this.style.display='none'"
            >

            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>Price: $${Number(item.price).toFixed(2)}</p>
                <p>Quantity: ${item.quantity}</p>

                <button onclick="changeQuantity(${item.id}, -1)">-</button>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
                <button onclick="removeItem(${item.id})">Remove</button>
            </div>

            <h3>$${(item.price * item.quantity).toFixed(2)}</h3>
        </div>
    `).join("");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    totalElement.textContent = "$" + total.toFixed(2);
    countElement.textContent = count;
}

function changeQuantity(id, amount) {
    let cart = getCart();

    cart = cart.map(item => {
        if (item.id === id) {
            item.quantity = Math.max(1, item.quantity + amount);
        }
        return item;
    });

    saveCart(cart);
    renderCart();
}

function removeItem(id) {
    const cart = getCart().filter(item => item.id !== id);
    saveCart(cart);
    renderCart();
}

renderCart();
