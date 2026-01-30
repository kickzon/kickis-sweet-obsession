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
                  <input type="number" name="amount" id="amount-${currentProduct.id}" value="1" disabled>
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
            calculateSpecialRules();
            updatePaymentOptions();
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

    /**************** MÅNDAGS RABATT ******************/
      function calculateSpecialRules() {
        let cartSum = 0;
        let orderProductCount = 0;

        for (let i = 0; i < cart.length; i++) {
            const productSum = cart[i].price * cart[i].amount;
            cartSum += productSum;
            orderProductCount += cart[i].amount;
        }

        let shippingCost = 0;
        if (orderProductCount > 15) {
            shippingCost = 0;
        } else {
            shippingCost = 25 + (0.1 * cartSum);
        }

        const date = new Date();
        const MONDAY = 1;
        let discount = 0;
        let discountText = '';

        if (date.getDay() === MONDAY && date.getHours() < 10) {
            discount = cartSum * 0.1;
            cartSum *= 0.9;
            discountText = `Måndagsrabatt: 10% (-${discount.toFixed(2)} kr)`;
        }

        const totalSum = cartSum + shippingCost;

        const shippingCostElement = document.querySelector('#shippingCost');
        if (shippingCostElement) {
            shippingCostElement.innerHTML = `Fraktkostnad: ${shippingCost.toFixed(2)} kr`;
        }

        const discountElement = document.querySelector('#discount');
        if (discountElement) {
            discountElement.innerHTML = discountText;
        }

        const grandTotalElement = document.querySelector('#grandTotal');
        if (grandTotalElement) {
            grandTotalElement.innerHTML = `Totalt att betala: ${totalSum.toFixed(2)} kr`;
        }

        return {
            cartSum: cartSum,
            shippingCost: shippingCost,
            discount: discount,
            totalSum: totalSum
        };
      }

      /************ HELG PÅSLAG ***************/

      function isWeekendSurcharge() {
        const date = new Date();
        const day = date.getDay();
        const hour = date.getHours();

        const FRIDAY = 5;
        const SATURDAY = 6;
        const SUNDAY = 0;
        const MONDAY = 1;

        if (day === FRIDAY && hour >= 15) {
            return true;
        }

        if (day === SATURDAY) {
            return true;
        }

        if (day === SUNDAY) {
            return true;
        }

        if (day === MONDAY && hour < 3) {
            return true;
        }

        return false;
      }

      function getPriceWithSurcharge(product) {
        let price = product.price;

        if (isWeekendSurcharge()) {
            price = price * 1.15;
        }

        if (product.amount >= 10) {
            price = price * 0.9;
        }

        return price;
      }

      /*************** TABORT FAKTURA ALLTERNATIV ***********/

      function updatePaymentOptions() {
        const invoiceOption = document.querySelector('#invoiceRadio');
        const invoiceLabel = invoiceOption ? invoiceOption.closest('.payment-option') : null;
        const paymentMessage = document.querySelector('#paymentMessage');

        let cartSum = 0;
        for (let i = 0; i < cart.length; i++) {
            const price = getPriceWithSurcharge(cart[i]);
            const productSum = price * cart[i].amount;
            cartSum += productSum;
        }

        if (cartSum > 800) {
            if (invoiceOption) {
                invoiceOption.disabled = true;

                if (invoiceOption.checked) {
                    const cardOption = document.querySelector('#cardRadio');
                    if (cardOption) {
                        cardOption.checked = true;
                    }
                }
            }

            if (paymentMessage) {
                paymentMessage.innerHTML = '⚠️ Faktura är inte tillgängligt för beställningar över 800 kr';
                paymentMessage.styele.display = 'block';
            }
        } else {
            if (invoiceOption) {
                invoiceOption.disabled = false;
            }
        }
      }

    /********************* TÖMMER BESTÄLLNINGSFORMULÄRET ********************/

    // Timer - variabler
    let inactivityTimer;
    let warningTimer;
    const INACTIVITY_TIME = 15 * 60 * 1000;
    const WARNING_TIME = 13 * 60 * 1000;

    //funktion för att starta om timern
    function resetInactivityTimer() {
        clearTimeout(inactivityTimer);
        clearTimeout(warningTimer);

        // Döljer varning om den visas
        const warningElement = document.querySelector('#timeoutWarning');
        if (warningElement) {
            warningElement.style.display = 'none';
        }

        // Varnar efter 13 minuter
        warningTimer = setTimeout(() => {
            showTimoutWarning();
        }, WARNING_TIME);

        // Tömmer förmulär efter 15 min
        inactivityTimer = setTimeout(() => {
            clearOrderForm();
        }, INACTIVITY_TIME);
    }

    // Funktion för att visa varning
    function showTimoutWarning() {
        alert ('⚠️ Ditt beställningsformulär kommer att rensas om 2 minuter om du inte slutför din beställning!');
    }

    // Funktion för att tömma beställningsformuläret
    function clearOrderForm() {
        const allForms = document.querySelectorAll('.order-form');
        allForms.forEach((form, index) => {
            if (index > 0) {
                form.remove();
            }
        });

        // Rensa det första formuläret
        const firstForm = document.querySelector('.order-form[data-customer="1"]');
        if (firstForm) {
            const inputs = firstForm.querySelectorAll('input');
            inputs.forEach(input => {
                input.value = '';
                input.disabled = false;
                input.classList.remove('filled');
            });

            firstForm.classList.remove('completed', 'editing', 'locked');
            const badge = firstForm.querySelector('.completion-badge');
            if (badge) {
                badge.remove();
            }
        }

        // Återställer räknare
        costumerCount = 1;
        completedForms.clear();

        // Rensa betalningsmetod
        const invoiceRadio = document.querySelector('#invocieRadio');
        const cardRadio = document.querySelector('#cardRadio');
        if (invoiceRadio) invoiceRadio.checked = false;
        if (cardRadio) cardRadio.checked = true;

        // Visa meddelande
        alert('⏰ Du var för långsam! Beställningsformuläret har rensats. Du har 15 minuter på dig att slutföra din beställning.');

        // Fokusera på första fältet
        const firstInput = firstForm ? firstForm.querySelector('input') : null;
        if (firstInput) {
            firstInput.focus();
        }
    }

    // Starta timer när sidan laddas
    document.addEventListener('DOMContentLoaded', function() {
        resetInactivityTimer();
        updatePaymentOptions();
    });

    // Återställ timer vid varje händelse
    document.addEventListener('click', resetInactivityTimer);
    document.addEventListener('keypress', resetInactivityTimer);
    document.addEventListener('input', resetInactivityTimer);
    document.addEventListener('change', resetInactivityTimer);
      

    /************************************************************************/
    /******************************* FORMULÄR *******************************/
    /************************************************************************/

        
    /****************** FÖRNAMN *******************/
      const firstNameRegEx = /^[A-Za-zÅÄÖåäö]{2,}([A-Za-zÅÄÖåäö' -]*[A-Za-zÅÄÖåäö])?$/;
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
      const lastNameRegEx = /^[A-Za-zÅÄÖåäö]{2,}([A-Za-zÅÄÖåäö' -]*[A-Za-zÅÄÖåäö])?$/;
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
      const addressRegEx = /^[A-ZÅÄÖ][a-zåäöA-ZÅÄÖ0-9\s.,-]{1,}$/;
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
        const inputFieldValue = postCode.value.trim();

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

      /****************** TELEFONNUMMER *******************/
      const phoneNumberRegEx = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/;
      const phoneNumber = document.querySelector('#phoneNumber');
      phoneNumber.addEventListener('focusout', validatePhoneNumberField);

      function validatePhoneNumberField() {
        const inputFieldValue = phoneNumber.value;

        if(inputFieldValue.length === 0) {
            return;
        }

        const isvalidPhoneNumber = phoneNumberRegEx.test(inputFieldValue);

        if(isvalidPhoneNumber) {
            phoneNumber.nextElementSibling.classList.add('hidden');
        } else {
            phoneNumber.nextElementSibling.classList.remove('hidden');
        }

        return isvalidPhoneNumber;
      }

      /************* E-POST ******************/
      const emailRexEx = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
      const email = document.querySelector('#email');
      email.addEventListener('focusout', validateEmailField);

      function validateEmailField() {
        const inputFieldValue = email.value;

        if(inputFieldValue.length === 0) {
            return;
        }

        const isvalidEmail = emailRexEx.test(inputFieldValue);

        if(isvalidEmail) {
            email.nextElementSibling.classList.add('hidden');
        } else {
            email.nextElementSibling.classList.remove('hidden');
        }

        return isvalidEmail;
      }

      /******************** VÄLJ BETALSÄTT ***************/

    const invoiceFields = document.querySelector('#invoiceFields');
    const invoiceRadio = document.querySelector('#invoiceRadio');
    invoiceRadio.addEventListener('change', toggleInvoiceField);
    function toggleInvoiceField() {
        if(invoiceRadio.checked) {
           invoiceFields.classList.remove('hidden');
           cardFields.classList.add('hidden');
        }
    }

    const cardFields = document.querySelector('#cardFields');
    const cardRadio = document.querySelector('#cardRadio');
    cardRadio.addEventListener('change', toggleCardField);
    function toggleCardField() {
        if(cardRadio.checked) {
            cardFields.classList.remove('hidden');
            invoiceFields.classList.add('hidden');
        }
    }
    
    
    const ssnRegEx = /^(19|20)?\d{6}[- ]?\d{4}$/;
    const ssn = document.querySelector('#ssn');
    ssn.addEventListener('focusout', validateSsnField);

      function validateSsnField() {
        const inputFieldValue = ssn.value;

        if(inputFieldValue.length === 0) {
            return;
        }

        const isvalidSsn = ssnRegEx.test(inputFieldValue);

        if(isvalidSsn) {
            ssn.nextElementSibling.classList.add('hidden');
        } else {
            ssn.nextElementSibling.classList.remove('hidden');
        }

        return isvalidSsn;
    }
      
// Beställknappen

const orderBtn = document.querySelector('#orderBtn');
const invoiceRadioBtn = document.querySelector('#invoiceRadio');
const cardRadioBtn = document.querySelector('#cardRadio');
const ssnInput = document.querySelector('#ssn');
const ssnError = document.querySelector('#ssnError');
const orderSummary = document.querySelector('#orderSummary');

// Funktion för att kolla om knappen ska aktiveras
function toggleOrderBtn() {
  if (invoiceRadioBtn.checked) {
    const ssnRegex = /^(19|20)?\d{6}[- ]?\d{4}$/;
    orderBtn.disabled = !ssnRegex.test(ssnInput.value);
  } else if (cardRadioBtn.checked) {
    orderBtn.disabled = false;
  } else {
    orderBtn.disabled = true;
  }
}

// Lyssna på ändringar
invoiceRadio.addEventListener('change', toggleOrderBtn);
cardRadio.addEventListener('change', toggleOrderBtn);
ssnInput.addEventListener('input', toggleOrderBtn);

// Klick på Beställ-knappen
orderBtn.addEventListener('click', () => {
  let paymentMethod = invoiceRadio.checked ? 'Faktura' : 'Kort';
  let deliveryTime = '3-5 arbetsdagar'; 

  let summaryHtml = `
    <h3>Beställning mottagen!</h3>
    <p>Betalsätt: ${paymentMethod}</p>
    ${invoiceRadio.checked ? `<p>Personnummer: ${ssnInput.value}</p>` : ''}
    <p>Beräknad leveranstid: ${deliveryTime}</p>
  `;

  orderSummary.innerHTML = summaryHtml;
  orderSummary.classList.remove('hidden');
});
      
      


    

