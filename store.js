let total = 0;

function addToCart(price) {
    total += price;
    document.getElementById("total").innerText = total;
    localStorage.setItem("totalAmount", total);
}

function goToPayment() {
    if (total === 0) {
        alert("Please add items to cart");
        return;
    }
    window.location.href = "payment.html";
}
