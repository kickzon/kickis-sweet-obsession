import './style.css';
import products from './products.mjs';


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

// Plus minus knappar
function addQuantityListeners() {
  const plusButtons = document.querySelector('.plus');
  const minusButtons = document.querySelector('.minus');

  plusButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const index = btn.dataset.index;
      filteredProducts[index].quantity++;
      printProducts();
    });
  });

  minusButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const index = btn.dataset.index;
      if (filteredProducts[index].quantity > 0) {
        filteredProducts[index].quantity--;
        printProducts();
      }
    });
  });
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
                <div class="quantity-controls"></div>
                  <button class="minusBtn" data-id="${currentProduct.id}">-</button>
                  <span class="count">${currentProduct.quantity}</span>
                  <button class="plusBtn" data-id="${currentProduct.id}">+</button>
                </div>
            </article>
            `;

            productsListing.innerHTML += html;
    }
}

printProducts();