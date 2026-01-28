import './style.css';
import products from './products.mjs';

const cart = [];
let filteredProducts = Array.from(products);
const productsListing = document.querySelector('#products');

/************************************************************************/
/****************************** FILTER **********************************/
/************************************************************************/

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

/************************************************************************/
/****************************** SORTERA *********************************/
/************************************************************************/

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
    filteredProducts.sort((product1, product2) => product1.price - product2.price);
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
                  <input type="number" id="amount-${currentProduct.id}" value="1" disabled>
                  <button class="plusBtn" data-id="${currentProduct.id}">+</button>
                  <button class="buyBtn" data-id="${currentProduct.id}">Köp!</button>
            </article>
            `;
    }
        
    productsListing.innerHTML = html;


    /************************************************************************/
    /****************************** MINUS KNAPP *****************************/
    /************************************************************************/
    const minusBtn = document.querySelectorAll('#products button.minusBtn');
    minusBtn.forEach((btn) => {
      btn.addEventListener('click', decreaseProductcount);
    });

     function decreaseProductcount(e) {
        const clickedBtnId = e.target.dataset.id;
        const input = document.querySelector(`#amount-${clickedBtnId}`);

        let amount = Number(input.value) -1;
        if (amount < 1) {
            amount = 1;
        }
        input.value = amount;
     }

    /************************************************************************/
    /****************************** PLUS KNAPP ******************************/
    /************************************************************************/
    const plusBtn = document.querySelectorAll('#products button.plusBtn');
    plusBtn.forEach((btn) => {
        btn.addEventListener('click', increaseProductCount);
    });

        function increaseProductCount(e) {
          const clickedBtnId = e.target.dataset.id;
          const input = document.querySelector(`#amount-${clickedBtnId}`);
          input.value = Number (input.value) + 1;
        }

    /************************************************************************/
    /**************************** LÄGG I VARUKORG ***************************/
    /************************************************************************/
    const buyBtn = document.querySelectorAll('#products button.buyBtn');
    buyBtn.forEach((btn) => {
        btn.addEventListener('click', addProductToCart);

    });
        function addProductToCart(e) {
          const clickedBtnId = Number (e.target.dataset.id);

          const product = products.find(product => product.id === clickedBtnId);

          if (product === undefined) {
            return;
          }

          const inputField = document.querySelector(`#amount-${clickedBtnId}`);
          let amount = Number(inputField.value);
          if (amount < 0) {
            return;
          }

          inputField.value = 1;

          const index = cart.findIndex(product => product.id === clickedBtnId);
          if (index === -1) {
            product.amount = amount;
            cart.push(product);
          } else {
            product.amount += amount;
          }

          updateCartTotals();

          printCart();
        }

        const cartTotalElement = document.querySelector('#cartTotal');
        function updateCartTotals() {
            let cartTotal = 0;

            for (let i = 0; i < cart.length; i++) {
                const productSum = cart[i].price * cart[i].amount;
                cartTotal += productSum;
            }

            cartTotalElement.innerHTML = `Totalt: ${cartTotal} kr`;

            highlightCartTotalChange();
        }

        function highlightCartTotalChange() {
            cartTotalElement.classList.add('highlight-price');

            const SECONDS_IN_MS = 1000;
            const SECONDS = 1;
            setTimeout(removeCartTotalHighlight, SECONDS_IN_MS * SECONDS);
        }

        function removeCartTotalHighlight() {
            cartTotalElement.classList.remove('highlight-price');
        }

        const cartSection = document.querySelector('#cart');
        function printCart() {
          cartSection.innerHTML = '';

          for (let i = 0; i < cart.length; i++) {
            cartSection.innerHTML += `
            <article>
              ${cart[i].name}: <br>
              ${cart[i].price} Kr
              <button data-id="${cart[i].id}" class="minus-cart-product">-</button>
              ${cart[i].amount} st
              <button data-id="${cart[i].id}" class="plus-cart-product">+</button>
              <button data-id="${i}" class="delete-product">Radera</button>

              </article>
            `;
          }

        /************************************************************************/
        /******************* TABORT PRODUKT FRÅN VARUKORG ***********************/
        /************************************************************************/
          const deleteBtns = document.querySelectorAll('button.delete-product');
          deleteBtns.forEach((btn) =>{
            btn.addEventListener('click', deleteProductFromCart);
          });

          function deleteProductFromCart(e) {
            const rowId = Number(e.target.dataset.id);

            cart.splice(rowId, 1);

            printCart();
            updateCartTotals();
          }


        /************************************************************************/
        /*************** ÖKA ANTALET PRODUKTER FRÅN VARUKORGEN ******************/
        /************************************************************************/
          
          const cartPlusBtns = document.querySelectorAll('button.plus-cart-product');
          cartPlusBtns.forEach((btn) => {
            btn.addEventListener('click', addproductFromCart);
          });

          function addproductFromCart(e) {
            const rowId = Number(e.target.dataset.id);
            const product = cart.find(product => product.id === rowId);

            product.amount += 1;

            printCart();
            updateCartTotals();
          }

        /************************************************************************/
        /*************** MINSKA ANTALET PRODUKTER FRÅN VARUKORGEN ***************/
        /************************************************************************/
          
          const cartMinusBtns = document.querySelectorAll('button.minus-cart-product');
          cartMinusBtns.forEach((btn) => {
            btn.addEventListener('click', decreaseProductFromCart);
          });

          function decreaseProductFromCart(e) {
            const rowId = Number(e.target.dataset.id);
            const product = cart.find(product => product.id === rowId);

            if (product.amount <= 0) {
                return;
            }
            product.amount -= 1;

            printCart();
            updateCartTotals();
          }
        }
      }

      printProducts();


        /************************************************************************/
        /************************** SPECIAL REGLER ******************************/
        /************************************************************************/

      let cartSum = cartTotalElement();
      let shippingCost = 25;
      let orderProductCount = products.amount;
      const date = new Date(2026, 0, 26, 9, 0);

      function calculateShipping() {
        if (orderProductCount > 15) {
            shippingCost = 0;
        } else {
            shippingCost = 25 + (0.1 * cartSum);
        }

        document.querySelector('#shippingCost').innerHTML = `Fraktkostnad:${shippingCost} kr`;
      }

      calculateShipping();

      const MONDAY = 1;
      if (date.getDay() === MONDAY && date.getHours() < 10) {
        cartSum *= 0.9;

        document.querySelector('#discount').innerHTML = 'Måndagsrabatt: 10% på hela beställningen.'
      }

      document.querySelector('#cartTotal').innerHTML = `${cartSum} kr`;



    /************************************************************************/
    /******************************* FORMULÄR *******************************/
    /************************************************************************/

        
    /****************** FÖRNAMN *******************/
      const firstNameRegEx = /^[A-Za-zÅÄÖåäö][A-Za-zÅÄÖåäö' -]*[A-Za-zÅÄÖåäö]$/;
      const firstName = document.querySelector('#firstName');
      firstName.addEventListener('focusout', validateFirstNameField);

      function validateFirstNameField() {
        const inputFieldValue = firstName.value;

        if(inputFieldValue.length === 0) {
            return;
        }

        const isValidFirstName = firstNameRegEx.test(inputFieldValue);

        if(isValidFirstName) {
            firstName.nextElementSibling.classList.add('hidden');
        } else {
            firstName.nextElementSibling.classList.remove('hidden');
        }

        return isValidFirstName;
      }

    /****************** EFTERNAMN *******************/
      const lastNameRegEx = /^[A-Za-zÅÄÖåäö][A-Za-zÅÄÖåäö' -]*[A-Za-zÅÄÖåäö]$/;
      const lastName = document.querySelector('#lastName');
      lastName.addEventListener('focusout', validateLastNameField);

      function validateLastNameField() {
        const inputFieldValue = lastName.value;

        if(inputFieldValue.length === 0) {
            return;
        }

        const isValidLastName = lastNameRegEx.test(inputFieldValue);

        if(isValidLastName) {
            lastName.nextElementSibling.classList.add('hidden');
        } else {
            lastName.nextElementSibling.classList.remove('hidden');
        }

        return isValidLastName;
      }

      /****************** ADRESS *******************/
      const addressRegEx = /^[A-ZÅÄÖ][a-zåäöA-ZÅÄÖ\s.-]+$/;
      const address = document.querySelector('#address');
      address.addEventListener('focusout', validateAddressField);

      function validateAddressField() {
        const inputFieldValue = address.value;

        if(inputFieldValue.length === 0) {
            return;
        }

        const isValidAddress = addressRegEx.test(inputFieldValue);

        if(isValidAddress) {
            address.nextElementSibling.classList.add('hidden');
        } else {
            address.nextElementSibling.classList.remove('hidden');
        }

        return isValidAddress;
      }

      /****************** POSTNUMMER *******************/
      const postCodeRegEx = /^\d{3}\s?\d{2}$/;
      const postCode = document.querySelector('#postCode');
      postCode.addEventListener('focusout', validatePostCodeField);

      function validatePostCodeField() {
        const inputFieldValue = postCode.value;

        if(inputFieldValue.length === 0) {
            return;
        }

        const isValidPostCode = postCodeRegEx.test(inputFieldValue);

        if(isValidPostCode) {
            postCode.nextElementSibling.classList.add('hidden');
        } else {
            postCode.nextElementSibling.classList.remove('hidden');
        }

        return isValidPostCode;
      }


      


    

