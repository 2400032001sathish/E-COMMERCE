let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;

    document.getElementById("total").innerText = total;
    alert(name + " added to cart");
}

function goToCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("total", total);
    window.location.href = "cart.html";
}
