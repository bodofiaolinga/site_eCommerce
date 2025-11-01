//recuperation du panier
let cart=JSON.parse(localStorage.getItem("cart")) || [];


// affichage des elements du panier
function addcart(){
 
    const gobal=document.getElementById("cart__items");
    gobal.innerHTML="";

    if(cart.length===0){

        gobal.innerHTML= "<p>Votre panier est vide </p>";

        updateTotals();
        return;

    }

     // Sinon, pour chaque produit du panier :
  cart.forEach((product) => {
    // Création d’un article <article> pour chaque produit
    const article = document.createElement("article");
    article.classList.add("cart__item");
    article.dataset.id = product.id;    
    article.dataset.color = product.color; 
    // On injecte le HTML du produit
    article.innerHTML = `
      <div class="cart__item__img">
        <img src="${product.imageUrl}" alt="${product.altTxt}">
      </div>

      <div class="cart__item__content">
        <div class="cart__item__content__description">
          <h2>${product.name}</h2>
          <p>${product.color}</p>
          <p>${product.price} €</p>
        </div>

        <div class="cart__item__content__settings">
          <div class="cart__item__content__settings__quantity">
            <p>Quantité :</p>
            <input 
              type="number" 
              class="itemQuantity" 
              name="itemQuantity" 
              min="1" max="100" 
              value="${product.quantity}">
          </div>

          <div class="cart__item__content__settings__delete">
            <p class="deleteItem">Supprimer</p>
          </div>
        </div>
      </div>
    `;

    // Ajout d’un événement pour la suppression
    article.querySelector(".deleteItem").addEventListener("click", () => deleteItem(product.id, product.color));

    // Ajout d’un événement pour la modification de la quantité
    article.querySelector(".itemQuantity").addEventListener("change", (e) => updateQuantity(product.id, product.color, e.target.value));

    // ajout de l’article complet au conteneur
    gobal.appendChild(article);
  });

  //met à jour le total global
  updateTotals();
}


     
//  Fonction pour calculer le total

function updateTotals() {

  const totalQuantity = cart.reduce((sum, p) => sum + Number(p.quantity), 0);
const totalPrice = cart.reduce((sum, p) => sum + Number(p.quantity) * Number(p.price), 0);


  // On affiche les résultats dans les <span> du HTML
  document.getElementById("totalQuantity").textContent = totalQuantity;
  document.getElementById("totalPrice").textContent = totalPrice;
}


function updateQuantity(id,color,newQuantity){

const qant=cart.find(p=> p.id===id && p.color===color);

if (qant) return;

const q = parseInt(newQuantity);

  // Vérification : quantité entre 1 et 100
  if (q <= 0 || q > 100) {
    alert("Quantité invalide (entre 1 et 100)");
    return;
  }
    qant.quantity=q;


     localStorage.setItem("cart", JSON.stringify(cart));

  
  updateTotals();



}


function deleteItem(id, color) {
 
  cart = cart.filter(p => !(p.id === id && p.color === color));

  // Mise à jour du localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  // Réaffichage du panier
  addcart();
}

// Gérer la validation du formulaire


function handleOrderForm() {
  const form = document.querySelector(".cart__order__form");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); 

    // On récupère les champs
    const firstName = form.firstName.value.trim();
    const lastName = form.lastName.value.trim();
    const address = form.address.value.trim();
    const city = form.city.value.trim();
    const email = form.email.value.trim();

    // Expressions régulières pour vérifier les données
    const nameRegex = /^[A-Za-zÀ-ÿ\s'-]+$/;
    const addressRegex = /^[A-Za-zÀ-ÿ0-9\s,'-]+$/;
    const emailRegex = /^[\w.-]+@[\w.-]+\.\w+$/;

    // Validation
    if (!nameRegex.test(firstName)) {
      document.getElementById("firstNameErrorMsg").textContent = "Prénom invalide (pas de chiffre).";
      return;
    }
    if (!nameRegex.test(lastName)) {
      document.getElementById("lastNameErrorMsg").textContent = "Nom invalide (pas de chiffre).";
      return;
    }
    if (!addressRegex.test(address)) {
      document.getElementById("addressErrorMsg").textContent = "Adresse invalide.";
      return;
    }
    if (!nameRegex.test(city)) {
      document.getElementById("cityErrorMsg").textContent = "Ville invalide.";
      return;
    }
    if (!emailRegex.test(email)) {
      document.getElementById("emailErrorMsg").textContent = "Email invalide.";
      return;
    }

    // Vérification
    if (cart.length === 0) {
      alert("Votre panier est vide !");
      return;
    }

    // Création de l’objet à envoyer au back-end
    const order = {
      contact: { firstName, lastName, address, city, email },
      products: cart.map(p => p.id),
    };

    // Envoi de la commande à l’API
    fetch("http://localhost:3000/api/products/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    })
      .then(res => res.json())
      .then(data => {
        
        localStorage.removeItem("cart");
        window.location.href = `confirmation.html?orderId=${data.orderId}`;
      })
      .catch(() => alert("Erreur lors de la commande."));
  });
}


addcart();

handleOrderForm();