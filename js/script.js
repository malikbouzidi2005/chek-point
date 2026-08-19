// Sélectionner tous les produits
let products = document.querySelectorAll(".body");
console.log(products)
// Fonction pour calculer le prix total
// function updateTotal() {
//   let total = 0;

//   products.forEach(function (product) {
//     let price = product.querySelector(".unit-price");
//     let quantity = product.querySelector(".quantity");

//     if (price && quantity) {
//       let priceValue = parseFloat(price.textContent);
//       let quantityValue = parseInt(quantity.textContent);

//       total = total + priceValue * quantityValue;
//     }
//   });

//   document.querySelector(".total").textContent = total + " $";
// }

// Pour chaque produit
products.forEach(function (product) {
  let plus = product.querySelector(".fa-plus-circle");
  let minus = product.querySelector(".fa-minus-circle");
  let quantity = product.querySelector(".quantity");
  let trash = product.querySelector(".fa-trash-alt");
  let heart = product.querySelector(".fa-heart");

  // =========================
  // BOUTON +
  // =========================
  plus.addEventListener("click", function () {
    let qte = parseInt(quantity.textContent);

    qte = qte + 1;

    quantity.textContent = qte;

    updateTotal();
  });

  // =========================
  // BOUTON -
  // =========================
  minus.addEventListener("click", function () {
    let qte = parseInt(quantity.textContent);

    if (qte > 0) {
      qte = qte - 1;
      quantity.textContent = qte;
    }

    updateTotal();
  });

  // =========================
  // BOUTON SUPPRIMER
  // =========================
  trash.addEventListener("click", function () {
    product.remove();

    updateTotal();
  });

  // =========================
  // BOUTON COEUR
  // =========================
  heart.addEventListener("click", function () {
    console.log(heart.getAttribute('class'));
    heart.classList.toggle("liked");
  });
});

// Calcul initial
updateTotal();
