

fetch("http://localhost:3000/api/products")
  .then((res) => res.json())
  .then((products) => {
    const itemsContainer = document.getElementById("items");

    products.forEach((product) => {

    //creation d'un lien
      const link = document.createElement("a");
      link.href = `./product.html?id=${product._id}`;
   
//creation d'un article
      const article = document.createElement("article");
      const img = document.createElement("img");
      img.src = product.imageUrl;
      img.alt = product.altTxt;

   
      const h3 = document.createElement("h3");
      h3.classList.add("productName");
      h3.textContent = product.name;

      const p = document.createElement("p");
      p.classList.add("productDescription");
      p.textContent = product.description;

     
      //assemblage
      article.appendChild(img);
      article.appendChild(h3);
      article.appendChild(p);
      link.appendChild(article);
      itemsContainer.appendChild(link);
    });
  })
  .catch((error) => {
    console.error("Erreur lors du chargement des produits :", error);
  });


