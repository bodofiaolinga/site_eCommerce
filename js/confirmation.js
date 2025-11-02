
const params = new URLSearchParams(window.location.search);

const orderId = params.get("orderId");

const orderIdElement = document.getElementById("orderId");


if (orderId) {
  orderIdElement.textContent = orderId; 
} else {
  orderIdElement.textContent = "Aucune commande trouvée.";
}

localStorage.removeItem("cart");
