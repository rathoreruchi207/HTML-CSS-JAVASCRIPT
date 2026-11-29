const products = [
    { id: 1, name: "Shoes", price: 1000, category: "fashion", image: "https://via.placeholder.com/150" },
    { id: 2, name: "Shirt", price: 800, category: "fashion", image: "https://via.placeholder.com/150" },
    { id: 3, name: "Watch", price: 1500, category: "electronics", image: "https://via.placeholder.com/150" },
    { id: 4, name: "Headphones", price: 2000, category: "electronics", image: "https://via.placeholder.com/150" }
];

const productList = document.getElementById("product-list");
const cartList = document.getElementById("cart");
const totalEl = document.getElementById("total");
const countEl = document.getElementById("count");
const searchEl = document.getElementById("search");
const filterEl = document.getElementById("filter");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts(filteredProducts) {
    productList.innerHTML = "";

    filteredProducts.forEach(product => {
        const div = document.createElement("div");
        div.classList.add("product");

        div.innerHTML = `
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">Add</button>
        `;

        productList.appendChild(div);
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCart();
}

function updateCart() {
    cartList.innerHTML = "";
    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;
        count += item.qty;

        const li = document.createElement("li");
        li.innerHTML = `
            ${item.name} - ₹${item.price} x ${item.qty}
            <button onclick="increaseQty(${index})">+</button>
            <button onclick="decreaseQty(${index})">-</button>
        `;

        cartList.appendChild(li);
    });

    totalEl.innerText = total;
    countEl.innerText = count;

    localStorage.setItem("cart", JSON.stringify(cart));
}

function increaseQty(index) {
    cart[index].qty++;
    updateCart();
}

function decreaseQty(index) {
    if (cart[index].qty > 1) {
        cart[index].qty--;
    } else {
        cart.splice(index, 1);
    }
    updateCart();
}

function clearCart() {
    cart = [];
    updateCart();
}

searchEl.addEventListener("input", () => {
    const value = searchEl.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(value));
    displayProducts(filtered);
});

filterEl.addEventListener("change", () => {
    const value = filterEl.value;

    if (value === "all") {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === value);
        displayProducts(filtered);
    }
});

displayProducts(products);
updateCart();