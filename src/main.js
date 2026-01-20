import './style.css';
import products from './products.mjs';

const cart = [];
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

    let html = '';

    for (let i = 0; i < filteredProducts.length; i++) {
        const currentProduct = filteredProducts[i];

         html += `
            <article>
                <img src="${currentProduct.img}" alt="">
                <h3>${currentProduct.name}</h3>
                <div class="metadata">
                    <p>Pris: ${currentProduct.price} kr</p>
                    <p>Betyg: ${currentProduct.rating} ⭐</p>
                </div>
                <p>${currentProduct.category}</p>
                  <button class="minusBtn" data-id="${currentProduct.id}">-</button>
                  <input type="number" id="amount-${currentProduct.id}" disabled>
                  <button class="plusBtn" data-id="${currentProduct.id}">+</button>
            </article>
            `;
    }
        
    productsListing.innerHTML = html;

    const plusBtn = document.querySelectorAll('#products button.plusBtn');
    plusBtn.forEach((btn) => {
      btn.addEventListener('click', addProductToCart);
     });

        const minusBtn = document.querySelectorAll('#products button.minusbtn');
        minusBtn.forEach((btn) => {
          btn.addEventListener('click', increaseProductCount);
        });

        function increaseProductCount(e) {
          const clickedBtnId = e.target.dataset.id;
          const input = document.querySelector(`#amount-${clickedBtnId}`);
          input.value = Number(input.value) + 1;
        }

        function addProductToCart(e) {
          const clickedBtnId = Number(e.target.dataset.id);

          const product = products.find(product => product.id === clickedBtnId);

          if (product === undefined) {
            return;
          }

          const index = cart.findIndex(product => product.id === clickedBtnId);
          if (index === -1) {
            product.amount = 1;
            cart.push(product);
          } else {
            product.amount += 1;
          }

          printCart();
        }

        const cartSection = document.querySelector('#cart');
        function printCart() {
          cartSection.innerHTML = '';

          for (let i = 0; i < cartSection.length; i++) {
            cartSection.innerHTML += `
              <p>${cart[i].name}: ${cart[i].amount} st</p>
            `;
          }
        }
      }
    

printProducts();