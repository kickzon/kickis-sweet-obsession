import './style.css';

/************************************* PRODUKTER *********************************/

/********************* Tarte **************************/
const products = [
  {
    name: "Tarte au chocolat",
    price: 79, 
    rating: 4.0,
    category: "Tarte",
    img: "./img/tarte_au_chocolat.jpg",
  },
  {
    name: "Lemon meringue tarte",
    price: 99,
    rating: 5.0,
    category: "Tarte",
    img: "img/lemon_meringue_tarte.jpg",
  },
  {
    name: "Hallon- och pistagetartelette",
    price: 95,
    rating: 4.8,
    category: "Tarte",
    img: "img/hallon_pistagetartelette.jpg"
  },
  {
    name: "Pistagetartelette Royal",
    price: 95, 
    rating: 4.0,
    category: "Tarte",
    img: "",
  },
  {
    name: "Vaniljtartelette",
    price: 85,
    rating: 3.0,
    category: "Tarte",
    img: "",
  },
  {
    name: "Gyllenbakad Äppeltartelette",
    price: 89,
    rating: 4.7,
    category: "Tarte",
    img: ""
  },

/****************** Bakelser *************************/

  {
    name: "Choux au Craquellin",
    price: 69, 
    rating: 4.0,
    category: "Pastories",
    img: ""
  },
  {
    name: "Cream Horn",
    price: 59,
    rating: 4.0,
    category: "Pastories",
    img: ""
  },
  {
    name: "Canelé de Bordeaux",
    price: 59,
    rating: 4.8,
    category: "Pastories",
    img: ""
  },
  {
    name: "Frasig Vaniljdröm",
    price: 59, 
    rating: 3.7,
    category: "Pastories",
    img: ""
  },
  {
    name: "Bärdröm Èclair",
    price: 69,
    rating: 4.0,
    category: "Pastories",
    img: ""
  },
  {
    name: "Rosa Pärla",
    price: 65,
    rating: 4.8,
    category: "Pastories",
    img: ""
  },

  /**************** TÅRTA *****************************/

  {
    name: "Bär Cheesecake",
    price: 89, 
    rating: 4.0,
    category: "Cake",
    img: ""
  },
  {
    name: "Cheesecake med hallon sås",
    price: 79,
    rating: 2.0,
    category: "Cake",
    img: ""
  },
  {
    name: "Mörk chokladfudgetårta",
    price: 95,
    rating: 3.0,
    category: "Cake",
    img: ""
  },
  {
    name: "Silkeslen Gräddrulle",
    price: 49, 
    rating: 3.8,
    category: "Cake",
    img: ""
  },
  {
    name: "Mangolyx",
    price: 79,
    rating: 4.1,
    category: "Cake",
    img: ""
  },
  {
    name: "Blåbärsdröm Deluxe",
    price: 75,
    rating: 3.7,
    category: "Cake",
    img: ""
  },

  /******************** DRYCK *********************/

  {
    name: "Americano",
    price: 79, 
    rating: 3.0,
    category: "Drinks",
    img: "img/americano.svg",
  },
  {
    name: "Capuccino",
    price: 89,
    rating: 4.0,
    category: "Drinks",
    img: ""
  },
  {
    name: "Espresso",
    price: 69,
    rating: 5.0,
    category: "Drinks",
    img: ""
  },
  {
    name: "Tea",
    price: 59,
    rating: 3.0,
    category: "Drinks",
    img: "img/tea.jpg"
  },
  {
    name: "Pink Lemonade",
    price: 49,
    rating: 5.0,
    category: "Drinks",
    img: ""
  },
  {
    name: "Vatten",
    price: 10,
    rating: 5.0,
    category: "Drinks",
    img: ""
  },
];

let filteredProducts = Array.from(products);
const productsListing = document.querySelector('#products');

/****************************** Filter **********************************/

const tarteBtn = document.querySelector('#tarteBtn');
tarteBtn.addEventListener('click', filterProductsByTarte);
function filterProductsByTarte() {
    filteredProducts = products.filter((product) => product.category === 'Tarte');
    printProducts();
}

const pastoriesBtn = document.querySelector('#pastoriesBtn');
pastoriesBtn.addEventListener('click', filterProductsByPastories);
function filterProductsByPastories() {
    filteredProducts = products.filter((product) => product.category === 'Pastories');
    printProducts();
}

const cakeBtn = document.querySelector('#cakeBtn');
cakeBtn.addEventListener('click', filterProductsByCake);
function filterProductsByCake() {
    filteredProducts = products.filter((product) => product.category === 'Cake');
    printProducts();
}

const drinksBtn = document.querySelector('#drinksBtn');
drinksBtn.addEventListener('click', filterProductsByDrinks);
function filterProductsByDrinks() {
    filteredProducts = products.filter((product) => product.category === 'Drinks');
    printProducts();
}

const showAllBtn = document.querySelector('#showAllBtn');
showAllBtn.addEventListener('click', showAllProducts);
function showAllProducts() {
    filteredProducts = Array.from(products);
    printProducts();
}

/************************************** SORTERA **************************/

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

    printProducts();
}

const sortByPriceBtn = document.querySelector('#sortByPriceBtn');
sortByPriceBtn.addEventListener('click', sortByPrice);
function sortByPrice() {
    filteredProducts.sort((product1, product2) => product1.price > product2.price);
    printProducts();
}

const showAllSortBtn = document.querySelector('#showAllSortBtn');
showAllSortBtn.addEventListener('click', showAllSortProducts);
function showAllSortProducts() {
    filteredProducts = Array.from(products);
    printProducts();
}

const sortByRatingBtn = document.querySelector('#sortByRatingBtn');
sortByRatingBtn.addEventListener('click', sortByRating);
function sortByRating() {
    filteredProducts.sort((product1, product2) => product1.rating < product2.rating);
    printProducts();
}

const sortByCategoryBtn = document.querySelector('#sortByCategoryBtn');
sortByCategoryBtn.addEventListener('click', sortByCategory);
function sortByCategory() {
    filteredProducts.sort((product1, product2) => {
        const product1Category = product1.category.toUpperCase();
        const product2Category = product2.category.toUpperCase();
        if (product1Category < product2Category) {
            return -1;
        }
        if (product1Category > product2Category) {
            return 1;
        }

        return 0;
    });

    printProducts();
}

function printProducts() {
    productsListing.innerHTML = '';
    for (let i = 0; i < filteredProducts.length; i++) {
        const currentProduct = filteredProducts[i];

        const html = `
            <article>
                <img src="${currentProduct.img}" alt="">
                <h3>${currentProduct.name}</h3>
                <div class="metadata">
                    <p>Pris: ${currentProduct.price} kr</p>
                    <p>Betyg: ${currentProduct.rating} ⭐</p>
                </div>
                <p>${currentProduct.category}</p>
            </article>
            `;

            productsListing.innerHTML += html;
    }
}

printProducts();