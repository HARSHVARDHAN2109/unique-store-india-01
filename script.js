 const products = [
    { id: 1, name: "Stylish Watch", price: 1499, image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49" },
    { id: 2, name: "Trendy Shoes", price: 1999, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff" },
    { id: 3, name: "Cool T-Shirt", price: 699, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts() {
    const container = document.getElementById("products");
    if (!container) return;

    container.innerHTML = "";

    products.forEach(p => {
        container.innerHTML += `
            <div class="card">
                <div class="badge">COD Available</div>
                <img src="${p.image}">
                <h3>${p.name}</h3>
                <p>₹${p.price}</p>
                <button onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        `;
    });

    updateCartCount();
}

function addToCart(id) {
    let item = cart.find(p => p.id === id);
    if (item) item.quantity += 1;
    else {
        let product = products.find(p => p.id === id);
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const count = document.getElementById("cart-count");
    if (count)
        count.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function displayCartPage() {
    const container = document.getElementById("cartItems");
    const totalEl = document.getElementById("cartTotal");
    if (!container) return;

    let total = 0;
    container.innerHTML = "";

    cart.forEach(item => {
        total += item.price * item.quantity;

        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}">
                <div>
                    <p><strong>${item.name}</strong></p>
                    <p>₹${item.price}</p>
                    <div class="quantity-controls">
                        <button onclick="changeQuantity(${item.id}, -1)">-</button>
                        ${item.quantity}
                        <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
            </div>
        `;
    });

    totalEl.innerText = "Total: ₹" + total;
}

function changeQuantity(id, change) {
    let item = cart.find(p => p.id === id);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0)
        cart = cart.filter(p => p.id !== id);

    localStorage.setItem("cart", JSON.stringify(cart));
    displayCartPage();
    updateCartCount();
}

function loadSavedAddress() {
    let saved = JSON.parse(localStorage.getItem("customerData"));
    if (!saved) return;

    document.getElementById("customerName").value = saved.name;
    document.getElementById("customerPhone").value = saved.phone;
    document.getElementById("customerAddress").value = saved.address;
}

function placeOrder() {

    let name = document.getElementById("customerName").value;
    let phone = document.getElementById("customerPhone").value;
    let address = document.getElementById("customerAddress").value;

    if (!name || !phone || !address) {
        alert("Fill all details");
        return;
    }

    localStorage.setItem("customerData", JSON.stringify({ name, phone, address }));

    let message = "Hello Unique Store India,%0A%0A";
    message += "Name: " + name + "%0A";
    message += "Phone: " + phone + "%0A";
    message += "Address: " + address + "%0A%0A";

    message += "Order:%0A";

    let total = 0;
    cart.forEach(item => {
        message += item.name + " x" + item.quantity + " - ₹" + (item.price * item.quantity) + "%0A";
        total += item.price * item.quantity;
    });

    message += "%0ATotal: ₹" + total;

    let phoneNumber = "919876543210"; // CHANGE THIS

    window.open("https://wa.me/" + phoneNumber + "?text=" + message);

    localStorage.removeItem("cart");
}

displayProducts();
