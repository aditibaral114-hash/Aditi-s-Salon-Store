let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
    const countSpan = document.getElementById("cart-count");
    if (countSpan) countSpan.textContent = cart.length;
}
updateCartCount();

document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", (e) => {
        const product = e.target.closest(".product")
        const item = {
            id: product.dataset.id,
            name: product.dataset.name,
            price: parseFloat(product.dataset.price)
        };
        cart.push(item);
        locakStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        alert(`${item.name} added to cart!`);
    });
});

if (window.location.pathname.includes("cart.html")) {
    const container = document.getElementById("cart-items");
    const totalSpan = document.getElementById("total")
    let total = 0;

    cart.forEach((item, index) =>{
        total += item.price;
        const div = document.createElement("div");
        div.innerHTML = `${item.name} - $${index.price.toFixed(2)}
        <button onclick="removeItem(${index})">Remove</button>`;
        container.appendChild(div);
    });
    totalSpan.textContent = total.toFixed(2);
}
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}