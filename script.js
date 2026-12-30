const app = document.getElementById("app");

let cart = JSON.parse(
    localStorage.getItem("cart") || "[]"
);

function showHome() {
    app.innerHTML = `
        <section class="hero">
            <h1>Welcome to ShopEasy</h1>
            <p>Find your favourite products.</p>
            <br>
            <a class="btn" href="#products">
                Explore Products
            </a>
        </section>
    `;
}

function showProducts() {

    const cards = products.map(product => `
        <div class="card">
            <div class="product-icon">${product.icon}</div>
            <h2>${product.name}</h2>
            <p>₹${product.price}</p>
            <button data-id="${product.id}">
                Add to Cart
            </button>
        </div>
    `).join("");

    app.innerHTML = `
        <h1>Our Products</h1>
        <div class="product-grid">
            ${cards}
        </div>
    `;

    app.querySelectorAll("button").forEach(button => {

        button.addEventListener("click", () => {

            const id = Number(button.dataset.id);

            cart.push(id);

            localStorage.setItem(
                "cart",
                JSON.stringify(cart)
            );

            button.textContent = "Added!";
        });
    });
}

function showCart() {

    const cartItems = cart.map(id =>
        products.find(product => product.id === id)
    ).filter(Boolean);

    if (cartItems.length === 0) {
        app.innerHTML = "<h1>Your Cart is Empty</h1>";
        return;
    }

    const total = cartItems.reduce(
        (sum, product) => sum + product.price,
        0
    );

    app.innerHTML = `
        <h1>My Cart</h1>

        <div class="product-grid">
            ${cartItems.map(product => `
                <div class="card">
                    <h2>${product.name}</h2>
                    <p>₹${product.price}</p>
                </div>
            `).join("")}
        </div>

        <h2>Total: ₹${total}</h2>

        <button id="clearCart">Clear Cart</button>
    `;

    document.getElementById("clearCart")
        .addEventListener("click", () => {

            cart = [];
            localStorage.removeItem("cart");
            showCart();
        });
}

// Client-side routing

function router() {

    const route = location.hash || "#home";

    if (route === "#products") {
        showProducts();
    } else if (route === "#cart") {
        showCart();
    } else {
        showHome();
    }
}

window.addEventListener("hashchange", router);

router();