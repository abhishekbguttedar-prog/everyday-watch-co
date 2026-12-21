const API_URL = "/api/products";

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
                <div style="
                    background:#191919;
                    padding:20px;
                    border:1px solid #333;
                    border-radius:8px;
                ">
                    <img
                        src="images/watches/${imageName}"
                        alt="${product.name}"
                        style="
                            width:100%;
                            height:240px;
                            object-fit:contain;
                            background:#222;
                            border-radius:6px;
                        "
                        onerror="this.style.display='none'"
                    >

                    <p style="color:#b20d25;font-size:12px;margin-top:20px;">
                        ${product.category}
                    </p>

                    <h3 style="margin:15px 0;">
                        ${product.name}
                    </h3>

                    <p style="color:#aaa;line-height:1.6;">
                        ${product.description}
                    </p>

                    <h3 style="margin:20px 0;color:#d4af37;">
                        $${Number(product.price).toFixed(2)}
                    </h3>

                    <p style="color:#aaa;font-size:13px;">
                        Stock: ${product.stock}
                    </p>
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
