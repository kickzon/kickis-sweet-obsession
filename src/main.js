import './style.css';

/********************* Tarte **************************/
const products = [
  {
    name: "Tarte au chocolat",
    price: 79, 
    rating: 4.0,
    category: "Tarte",
    img: "tarte_au_chocolat.jpg"
  },
  {
    name: "Lemon meringue tarte",
    price: 99,
    rating: 5.0,
    category: "Tarte",
    image: "src/img/lemon_meringue_tarte.jpg"
  },
  {
    name: "Hallon- och pistagetartelette",
    price: 95,
    rating: 4.8,
    category: "Tarte",
    image: ""
  },

/****************** Bakelser *************************/

  {
    name: "Choux au Craquellin",
    price: 69, 
    rating: 4.0,
    category: "Bakelser",
    image: ""
  },
  {
    name: "Cream Horn",
    price: 59,
    rating: 4.0,
    category: "Bakelser",
    image: ""
  },
  {
    name: "Canelé de Bordeaux",
    price: 59,
    rating: 4.8,
    category: "Bakelser",
    image: ""
  },

  /**************** TÅRTA *****************************/

  {
    name: "Bär Cheesecake",
    price: 89, 
    rating: 4.0,
    category: "Tårta",
    image: ""
  },
  {
    name: "Cheesecake med hallon sås",
    price: 79,
    rating: 2.0,
    category: "Tårta",
    image: ""
  },
  {
    name: "Mörk chokladfudgetårta",
    price: 95,
    rating: 3.0,
    category: "Tårta",
    image: ""
  },

  /******************** DRYCK *********************/

  {
    name: "Americano",
    price: 79, 
    rating: 3.0,
    category: "Dryck",
    image: ""
  },
  {
    name: "Capuccino",
    price: 89,
    rating: 4.0,
    category: "Dryck",
    image: ""
  },
  {
    name: "Espresso",
    price: 69,
    rating: 5.0,
    category: "Dryck",
    image: ""
  },
  {
    name: "Tea",
    price: 59,
    rating: 3.0,
    category: "Dryck",
    image: ""
  },
  {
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
      <img src="img/${product.image}" alt="${product.name}">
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