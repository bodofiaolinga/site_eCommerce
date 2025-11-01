
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

fetch(`http://localhost:3000/api/products/${productId}`)
  .then((res) => res.json())
  .then((product) => {
    
    document.title = product.name; 
    document.getElementById("title").textContent = product.name;
    document.getElementById("price").textContent = product.price;
    document.getElementById("description").textContent = product.description;

    //creation d'une image
    const imgContainer = document.querySelector(".item__img");
    const img = document.createElement("img");
    img.src = product.imageUrl;
    img.alt = product.altTxt;
    imgContainer.appendChild(img);

    const colorsSelect = document.getElementById("colors");
    product.colors.forEach((color) => {
      const option = document.createElement("option");
      option.value = color;
      option.textContent = color;
      colorsSelect.appendChild(option);
    });

    function AjouterPanier(product){

      const addpanier=document.getElementById("addToCart");
      addpanier.addEventListener('click',()=>{
      
      const color=document.getElementById("colors").value;
      const quantity=parseInt(document.getElementById("quantity").value);

      if (!color) {
        alert("Veuillez choisir une couleur !");
      return;
      }

      if ( quantity < 1 || quantity > 100) {
      alert("Veuillez choisir une quantité entre 1 et 100 !");
      return;
     }
       const productToAdd = {
  id: product._id,
  name: product.name,
  color: color,
  quantity: Number(quantity),
  price: Number(product.price),
  imageUrl: product.imageUrl,
  altTxt: product.altTxt,
};

      let cart=JSON.parse(localStorage.getItem("cart")) || []

      const existing=cart.find(
        (item) =>item.id===productToAdd.id && item.color===productToAdd.color
      
      
      );

      if (existing) {
        existing.quantity += productToAdd.quantity;
      } else {
        cart.push(productToAdd);
      }
      
      localStorage.setItem("cart", JSON.stringify(cart));
      
      alert("Produit ajouté au panier !");
      })


 }
      AjouterPanier(product);

  })
  .catch((error) => {
    console.error("Erreur lors du chargement du produit :", error);
  });
