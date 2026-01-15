import './style.css';

/********************* Tarte **************************/
const products = [
  {
    id: 1,
    name: "Tarte au chocolat",
    price: 79, 
    rating: 4.0,
    category: "Tarte",
    img: "src/img/tarte_au_chocolat.jpg"
  },
  {
    id: 2,
    name: "Lemon meringue tarte",
    price: 99,
    rating: 5.0,
    category: "Tarte",
    image: "src/img/lemon_meringue_tarte.jpg"
  },
  {
    id: 3,
    name: "Hallon- och pistagetartelette",
    price: 95,
    rating: 4.8,
    category: "Tarte",
    image: ""
  },

/****************** Bakelser *************************/

  {
    id: 4,
    name: "Choux au Craquellin",
    price: 69, 
    rating: 4.0,
    category: "Bakelser",
    image: ""
  },
  {
    id: 5,
    name: "Cream Horn",
    price: 59,
    rating: 4.0,
    category: "Bakelser",
    image: ""
  },
  {
    id: 6,
    name: "Canelé de Bordeaux",
    price: 59,
    rating: 4.8,
    category: "Bakelser",
    image: ""
  },

  /**************** TÅRTA *****************************/

  {
    id: 7,
    name: "Bär Cheesecake",
    price: 89, 
    rating: 4.0,
    category: "Tårta",
    image: ""
  },
  {
    id: 8,
    name: "Cheesecake med hallon sås",
    price: 79,
    rating: 2.0,
    category: "Tårta",
    image: ""
  },
  {
    id: 9,
    name: "Mörk chokladfudgetårta",
    price: 95,
    rating: 3.0,
    category: "Tårta",
    image: ""
  },

  /******************** DRYCK *********************/

  {
    id: 10,
    name: "Americano",
    price: 79, 
    rating: 3.0,
    category: "Dryck",
    image: ""
  },
  {
    id: 11,
    name: "Capuccino",
    price: 89,
    rating: 4.0,
    category: "Dryck",
    image: ""
  },
  {
    id: 13,
    name: "Espresso",
    price: 69,
    rating: 5.0,
    category: "Dryck",
    image: ""
  },
  {
    id: 14,
    name: "Tea",
    price: 59,
    rating: 3.0,
    category: "Dryck",
    image: ""
  },
  {
    id: 12,
    name: "Pink Lemonade",
    price: 49,
    rating: 5.0,
    category: "Drinks",
    image: ""
  }

];

const productContainer = document.querySelector("#product-container");

products.forEach(product => {
  const productHTML = `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>Pris: ${product.price} kr</p>
      <p>Betyg: ${product.rating} ⭐</p>
      <p>Kategori: ${product.category}</p>
      <div id="product-container" class="cart-counter">
        <button id="minus">-</button>
        <span id="count">0</span>
        <button id="plus">+</button>
        </div>
    </article>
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

// Filtrering
let filteredProducts = Array.from(products);

const tartBtn = document.querySelector('#tartBtn');
const pastoriesBtn = document.querySelector('#pastoriesBtn');
const cakeBtn = document.querySelector('#cakeBtn');
const drinksBtn = document.querySelector('#drinksBtn');
const showAllBtn = document.querySelector('#showAllBtn');

tartBtn.addEventListener('click', filterProductsByTart);
pastoriesBtn.addEventListener('click', filterProductsByPastories);
cakeBtn.addEventListener('click', filterProductsByCake);
drinksBtn.addEventListener('click', filterProductsByDrinks);
showAllBtn.addEventListener('click', showAllProducts);

// Sortering

let sortProducts = Array.from(products)
const product = document.querySelector('#products-container')

const sortByNameBtn = document.querySelector('#sortByNameBtn');
sortByNameBtn.addEventListener('click', sortByName);

function sortByName() {
  filteredProducts.sort((product1, product2) => {
    const product1Name = product1.name.toUpperCase();
    const product2Name = product2.name.toUpperCase();

    if (product1Name < product2Name) {
      return -1;
    }
    if (product1Name > product2Name) {
      return 1;
    }

    return 0;
  });

}

// Funktioner
function showAllProducts() {
  filteredProducts = Array.from(products);
}

function filterProductsByTart() {
  filteredProducts = products.filter((product) => product.category === 'Tarte');
}

function filterProductsByPastories() {
  filteredProducts = products.filter((product) => product.category === 'Bakelser');
}

function filterProductsByCake() {
  filteredProducts = products.filter((product) => product.category === 'Tårta');
}

function filterProductsByDrinks() {
  filteredProducts = products.filter((product) => product.category === 'Dryck');
}