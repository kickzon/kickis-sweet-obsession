import './style.css';

const clickMeBtn = document.querySelector('#clickMe');
clickMeBtn.addEventListener('click', helloWorld);

function helloWorld() {
  alert('Hej Världen!');
}

/********************* Tarte **************************/
const products = [
  {
    id: 1,
    name: "Tarte au chocolat",
    price: 79, 
    rating: 4.0,
    category: "Tarte",
    image: "src/tarte_au_chocolat.jpg"
  },
  {
    id: 2,
    name: "Lemon meringue tarte",
    price: 99,
    rating: 5.0,
    category: "Tarte",
    image: "src/img/lemon_meringue_tart.jpg"
  },
  {
    id: 3,
    name: "Hallon- och pistagetartelette",
    price: 95,
    rating: 4.8,
    category: "Tarte",
    image: "images/bottle1.jpg"
  },

/****************** Bakelser *************************/

  {
    id: 4,
    name: "Choux au Craquellin",
    price: 69, 
    rating: 4.0,
    category: "Bakelser",
    image: "images/shoes1.jpg"
  },
  {
    id: 5,
    name: "Cream Horn",
    price: 59,
    rating: 4.0,
    category: "Bakelser",
    image: "images/shirt1.jpg"
  },
  {
    id: 6,
    name: "Canelé de Bordeaux",
    price: 59,
    rating: 4.8,
    category: "Bakelser",
    image: "images/bottle1.jpg"
  },

  /**************** TÅRTA *****************************/

  {
    id: 7,
    name: "Bär Cheesecake",
    price: 89, 
    rating: 4.0,
    category: "Tårta",
    image: "images/shoes1.jpg"
  },
  {
    id: 8,
    name: "Cheesecake med hallon sås",
    price: 79,
    rating: 2.0,
    category: "Tårta",
    image: "images/shirt1.jpg"
  },
  {
    id: 9,
    name: "Mörk chokladfudgetårta",
    price: 95,
    rating: 3.0,
    category: "Tårta",
    image: "images/bottle1.jpg"
  },

  /******************** DRYCK *********************/

  {
    id: 10,
    name: "Americano",
    price: 79, 
    rating: 3.0,
    category: "Dryck",
    image: "images/shoes1.jpg"
  },
  {
    id: 11,
    name: "Capuccino",
    price: 89,
    rating: 4.0,
    category: "Dryck",
    image: "images/shirt1.jpg"
  },
  {
    id: 13,
    name: "Espresso",
    price: 69,
    rating: 5.0,
    category: "Dryck",
    image: "images/shirt1.jpg"
  },
  {
    id: 14,
    name: "Tea",
    price: 59,
    rating: 3.0,
    category: "Dryck",
    image: "images/bottle1.jpg"
  },
  {
    id: 12,
    name: "Pink Lemonade",
    price: 49,
    rating: 5.0,
    category: "Drinks",
    image: "images/bottle1.jpg"
  }

];

const productContainer = document.getElementById("product-container");

products.forEach(product => {
  const productHTML = `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>Pris: ${product.price} kr</p>
      <p>Betyg: ${product.rating} ⭐</p>
      <p>Kategori: ${product.category}</p>
      <button>Lägg i kundvagn</button>
    </div>
  `;
  productContainer.innerHTML += productHTML;
});

// Fungerande knapp som räknar uppåt och nedåt
let count = 0;
const countE1 = document.querySelector('#count');
const plusBtn = document.querySelector('#plus');
const minusBtn = document.querySelector('#minus');

plusBtn.addEventListener('click', () => {
  count++;
  countE1.textContent = count;
});

minusBtn.addEventListener('click', () => {
  if (count > 0) {
    count--;
    countE1.textContent = count;
  }
});