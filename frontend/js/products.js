
const API_URL = "/api/products";
const CART_KEY = "ewc_cart";

const WATCH_IMAGES = [
    "watch-01-dress-black.jpg",
    "watch-02-chronograph-blue.jpg",
    "watch-03-gold-white.jpg",
    "watch-04-diver-green.jpg",
    "watch-05-rectangular-black.jpg",
    "watch-06-minimal-black.jpg",
    "watch-07-chronograph-rose.jpg",
    "watch-08-classic-silver.jpg",
    "watch-09-blue-dress.jpg",
    "watch-10-black-chronograph.jpg",
    "watch-11-green-rose-gold.jpg",
    "watch-12-black-diver.jpg",
    "watch-13-rectangular-white.jpg",
    "watch-14-black-minimal.jpg",
    "watch-15-blue-rose-chronograph.jpg",
    "watch-16-silver-textured.jpg"
];

function addToCart(product, imageName) {
    const cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        if (existing.quantity >= product.stock) {
            alert("Maximum available stock reached.");
            return;
        }
        existing.quantity++;
        existing.image = imageName;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            quantity: 1,
            image: imageName
        });
    }

    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    alert(product.name + " added to cart!");
}
async function loadProducts() {
    const container = document.getElementById("products-container");
    const loading = document.getElementById("loading");
    const error = document.getElementById("error");

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        const data = await response.json();

        loading.style.display = "none";

        container.innerHTML = data.products.map((product, index) => {
            const imageName = WATCH_IMAGES[index % WATCH_IMAGES.length];

            return `
                <div class="product-card">

                    <img
                        src="images/watches/${imageName}"
                        alt="${product.name}"
                        onerror="this.style.display='none'"
                    >

                    <p class="product-category">
                        ${product.category}
                    </p>

                    <h3>${product.name}</h3>

                    <p class="product-description">
                        ${product.description}
                    </p>

                    <p class="product-price">
                        $${Number(product.price).toFixed(2)}
                    </p>

                    <p class="product-stock">
                        Stock: ${product.stock}
                    </p>

                    <button
                        class="add-cart-btn"
onclick='addToCart(${JSON.stringify(product)}, "${imageName}")'                        ${product.stock <= 0 ? "disabled" : ""}
                    >
                        ${product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
                    </button>

                </div>
            `;
        }).join("");

    } catch (err) {
        loading.style.display = "none";
        error.textContent = "Unable to load watches. Please try again.";
        console.error(err);
    }
}

loadProducts();
