/* =========================================================
   CHECKOUT PAGE - VANILLA JAVASCRIPT
   No React / No TypeScript / No external library
========================================================= */


/* =========================================================
   IMPORTANT
   This key MUST be the same key used by your cart.js
========================================================= */

const CART_STORAGE_KEY = 'rafi_tokyo_cart';


/* =========================================================
   STATE
========================================================= */

let cartItems = [];

let discountPercent = 0;

let promoCode = '';


/* =========================================================
   LOAD CART
========================================================= */

function loadCart() {

  try {

    const savedCart =
      localStorage.getItem(CART_STORAGE_KEY);

    cartItems =
      savedCart
        ? JSON.parse(savedCart)
        : [];

  } catch (error) {

    console.error(
      'Could not load cart:',
      error
    );

    cartItems = [];
  }

}


/* =========================================================
   PRICE CALCULATION
========================================================= */

function getRawSubtotal() {

  return cartItems.reduce(
    (sum, item) => {

      const price =
        Number(item.price) || 0;

      const quantity =
        Number(item.quantity) || 1;

      return sum + (price * quantity);

    },
    0
  );

}


function getDiscountAmount() {

  const subtotal =
    getRawSubtotal();

  return (
    subtotal *
    discountPercent /
    100
  );

}


function getShippingFee() {

  // Same as original React code:
  // shippingFee = 0

  return 0;

}


function getFinalTotal() {

  const subtotal =
    getRawSubtotal();

  const discount =
    getDiscountAmount();

  const shipping =
    getShippingFee();

  return Math.max(
    0,
    subtotal - discount + shipping
  );

}


function getTotalItemCount() {

  return cartItems.reduce(
    (sum, item) =>
      sum +
      (Number(item.quantity) || 1),
    0
  );

}


/* =========================================================
   RENDER ORDER SUMMARY
========================================================= */

function renderOrderSummary() {

  const container =
    document.getElementById(
      'checkoutItems'
    );

  if (!cartItems.length) {

    container.innerHTML = `
      <div style="
        padding:20px 0;
        color:#78716c;
        font-size:13px;
      ">
        Your shopping bag is empty.
      </div>
    `;

    updateTotals();

    return;
  }


  container.innerHTML =
    cartItems
      .map((item) => {

        const price =
          Number(item.price) || 0;

        const quantity =
          Number(item.quantity) || 1;

        const lineTotal =
          price * quantity;


        /*
          Your existing cart may call this
          title, name, or productName.
        */

        const title =
          item.title ||
          item.name ||
          item.productName ||
          'Product';


        const image =
          item.image ||
          item.img ||
          '';


        const size =
          item.size || '';


        return `
          <div class="summary-item">

            <div class="summary-item-left">

              <div class="summary-image-wrapper">

                <img
                  src="${escapeHtml(image)}"
                  alt="${escapeHtml(title)}"
                  class="summary-image"
                  onerror="this.style.visibility='hidden'"
                >

                <span class="quantity-badge">
                  ${quantity}
                </span>

              </div>


              <div class="summary-product-info">

                <h4 class="summary-product-title">
                  ${escapeHtml(title)}
                </h4>

                <div class="summary-product-meta">

                  ${
                    size
                      ? escapeHtml(size)
                      : ''
                  }

                  ${
                    size && quantity > 1
                      ? ' · '
                      : ''
                  }

                  ${
                    quantity > 1
                      ? 'Qty: ' + quantity
                      : ''
                  }

                </div>

              </div>

            </div>


            <div class="summary-item-price">
              $${lineTotal.toFixed(2)}
            </div>

          </div>
        `;

      })
      .join('');


  updateTotals();

}


/* =========================================================
   UPDATE TOTALS
========================================================= */

function updateTotals() {

  const subtotal =
    getRawSubtotal();

  const discount =
    getDiscountAmount();

  const total =
    getFinalTotal();


  const totalItemCount =
    getTotalItemCount();


  document.getElementById(
    'subtotalLabel'
  ).textContent =
    `Subtotal (${totalItemCount} ${
      totalItemCount === 1
        ? 'item'
        : 'items'
    })`;


  document.getElementById(
    'subtotalAmount'
  ).textContent =
    `$${subtotal.toFixed(2)}`;


  document.getElementById(
    'codAmount'
  ).textContent =
    `$${total.toFixed(2)}`;


  document.getElementById(
    'finalTotal'
  ).textContent =
    `$${total.toFixed(2)}`;


  const discountRow =
    document.getElementById(
      'discountRow'
    );


  if (discount > 0) {

    discountRow.classList.remove(
      'hidden'
    );

    document.getElementById(
      'discountLabel'
    ).textContent =
      `Discount (${discountPercent}%)`;


    document.getElementById(
      'discountAmount'
    ).textContent =
      `-$${discount.toFixed(2)}`;

  } else {

    discountRow.classList.add(
      'hidden'
    );

  }

}


/* =========================================================
   PROMO CODE
   Same behavior as source React component
========================================================= */

function applyPromoCode(event) {

  event.preventDefault();


  const input =
    document.getElementById(
      'promoCode'
    );


  promoCode =
    input.value
      .trim()
      .toUpperCase();


  const message =
    document.getElementById(
      'promoMessage'
    );


  if (promoCode === 'TOKYO10') {

    discountPercent = 10;

    message.textContent =
      '🎉 10% Tokyo discount applied!';

    message.className =
      'promo-message success';

  }

  else if (promoCode === 'RAMEN5') {

    discountPercent = 15;

    message.textContent =
      '🎉 15% VIP discount applied!';

    message.className =
      'promo-message success';

  }

  else if (promoCode === '') {

    discountPercent = 0;

    message.textContent = '';

    message.className =
      'promo-message';

  }

  else {

    discountPercent = 0;

    message.textContent =
      '❌ Invalid discount code. Try "TOKYO10"';

    message.className =
      'promo-message error';

  }


  updateTotals();

}


/* =========================================================
   FORM VALIDATION
   Same rules as source React component
========================================================= */

function validateForm() {

  clearErrors();


  const errors = {};


  const email =
    document.getElementById(
      'email'
    ).value.trim();


  const fullName =
    document.getElementById(
      'fullName'
    ).value.trim();


  const address1 =
    document.getElementById(
      'address1'
    ).value.trim();


  const city =
    document.getElementById(
      'city'
    ).value.trim();


  const phone =
    document.getElementById(
      'phone'
    ).value.trim();


  /* EMAIL */

  if (!email) {

    errors.email =
      'Enter a valid email address';

  }

  else if (
    !/\S+@\S+\.\S+/.test(email)
  ) {

    errors.email =
      'Enter a valid email address';

  }


  /* FULL NAME */

  if (!fullName) {

    errors.fullName =
      'Enter your full name';

  }


  /* ADDRESS */

  if (!address1) {

    errors.address1 =
      'Enter your delivery street address';

  }


  /* CITY */

  if (!city) {

    errors.city =
      'Enter your city';

  }


  /* PHONE */

  if (!phone) {

    errors.phone =
      'Phone number is required for Cash on Delivery';

  }

  else if (
    phone.length < 7
  ) {

    errors.phone =
      'Please provide a valid phone number with area/country code';

  }


  /* DISPLAY ERRORS */

  Object.keys(errors).forEach(
    (field) => {

      const errorElement =
        document.getElementById(
          field + 'Error'
        );


      if (errorElement) {

        errorElement.textContent =
          errors[field];

      }


      const input =
        document.getElementById(
          field
        );


      if (input) {

        input.classList.add(
          'error'
        );

      }

    }
  );


  if (
    Object.keys(errors).length > 0
  ) {

    window.scrollTo({
      top: 120,
      behavior: 'smooth'
    });

    return false;

  }


  return true;

}


/* =========================================================
   CLEAR ERRORS
========================================================= */

function clearErrors() {

  document.querySelectorAll(
    '.error-message'
  ).forEach(
    element => {
      element.textContent = '';
    }
  );


  document.querySelectorAll(
    '.checkout-section input'
  ).forEach(
    input => {
      input.classList.remove(
        'error'
      );
    }
  );

}


/* =========================================================
   SUBMIT ORDER
========================================================= */

function handleSubmitOrder(event) {

  event.preventDefault();


  /* Empty cart */

  if (!cartItems.length) {

    alert(
      'Your shopping bag is empty.'
    );

    window.location.href =
      'index.html';

    return;

  }


  /* Validate */

  const valid =
    validateForm();


  if (!valid) {
    return;
  }


  /* Disable button */

  const submitButton =
    document.getElementById(
      'completeOrderBtn'
    );


  submitButton.disabled = true;


  submitButton.innerHTML = `
    <span class="loading-spinner"></span>
    Placing Cash on Delivery Order...
  `;


  /*
    Same 1000ms delay as original
    React implementation.
  */

  setTimeout(
    () => {

      const orderId =
        'PFT-' +
        Math.floor(
          100000 +
          Math.random() * 900000
        );


      const rawSubtotal =
        getRawSubtotal();


      const discountAmount =
        getDiscountAmount();


      const finalTotal =
        getFinalTotal();


      /* ===================================
         CREATE ORDER RECORD
      =================================== */

      const newOrder = {

        orderId: orderId,

        createdAt:
          new Date().toISOString(),

        items:
          [...cartItems],

        subtotal:
          rawSubtotal,

        discount:
          discountAmount,

        shippingFee:
          0,

        total:
          finalTotal,

        shippingInfo: {

          email:
            document.getElementById(
              'email'
            ).value.trim(),

          marketingOptIn:
            document.getElementById(
              'marketingOptIn'
            ).checked,

          fullName:
            document.getElementById(
              'fullName'
            ).value.trim(),

          country:
            document.getElementById(
              'country'
            ).value,

          address1:
            document.getElementById(
              'address1'
            ).value.trim(),

          address2:
            document.getElementById(
              'address2'
            ).value.trim(),

          city:
            document.getElementById(
              'city'
            ).value.trim(),

          postalCode:
            document.getElementById(
              'postalCode'
            ).value.trim(),

          phone:
            document.getElementById(
              'phone'
            ).value.trim(),

          billingSameAsShipping:
            document.getElementById(
              'billingSameAsShipping'
            ).checked,

          notes:
            document.getElementById(
              'notes'
            ).value.trim()

        },

        paymentMethod:
          'cash_on_delivery',

        deliveryEstimate:
          '3–5 Business Days (Direct from Tokyo Warehouse)',

        status:
          'Confirmed'

      };


      /* ===================================
         SAVE ORDER
      =================================== */

      localStorage.setItem(
        'latestOrder',
        JSON.stringify(newOrder)
      );


      /*
        Also save into an order history
        so you can later build an
        admin/order management page.
      */

      saveOrderToHistory(
        newOrder
      );


      /* ===================================
         CLEAR CART
      =================================== */

      localStorage.removeItem(
        CART_STORAGE_KEY
      );


      /* ===================================
         SUCCESS
      =================================== */

      /*====upgrading for OrderConfirmation-page===*/

      /*
      alert(
        'Order placed successfully!\\n\\n' +
        'Order #' +
        orderId +
        '\\n\\n' +
        'Payment: Cash on Delivery\\n' +
        'Total: $' +
        finalTotal.toFixed(2) +
        '\\n\\n' +
        'Thank you for your order.'
      );

      */

      /*
        Send customer to your
        confirmation page.
      */

      /*  
      window.location.href =
        'orderconfirmation.html';
      */
        

      window.location.replace('orderconfirmation.html')
        

    },
    1000
  );

}


/* =========================================================
   SAVE ORDER HISTORY
========================================================= */

function saveOrderToHistory(
  order
) {

  let orders = [];


  try {

    const existing =
      localStorage.getItem(
        'orderHistory'
      );


    orders =
      existing
        ? JSON.parse(existing)
        : [];


    if (!Array.isArray(orders)) {
      orders = [];
    }

  } catch (error) {

    orders = [];

  }


  orders.push(order);


  localStorage.setItem(
    'orderHistory',
    JSON.stringify(orders)
  );

}


/* =========================================================
   QUICK FILL DEMO INFO
   Same data behavior as source component
========================================================= */

function handleDemoFill() {

  document.getElementById(
    'email'
  ).value =
    'rafi.exe@gmail.com';


  document.getElementById(
    'marketingOptIn'
  ).checked =
    true;


  document.getElementById(
    'fullName'
  ).value =
    'Rafi Khan';


  document.getElementById(
    'country'
  ).value =
    'Japan';


  document.getElementById(
    'address1'
  ).value =
    'Horinouchi 4-9-13';


  document.getElementById(
    'address2'
  ).value =
    'Apartment 4B';


  document.getElementById(
    'city'
  ).value =
    'Tokyo';


  document.getElementById(
    'postalCode'
  ).value =
    '100';


  document.getElementById(
    'phone'
  ).value =
    '+8111111111';


  document.getElementById(
    'billingSameAsShipping'
  ).checked =
    true;


  document.getElementById(
    'notes'
  ).value =
    'Please call 15 minutes before delivery. Exact cash is prepared.';


  clearErrors();

}


/* =========================================================
   NOTES
========================================================= */

function toggleNotes() {

  const container =
    document.getElementById(
      'notesContainer'
    );


  container.classList.toggle(
    'hidden'
  );

}


/* =========================================================
   NAVIGATION
========================================================= */

function backToStore() {

  window.location.href =
    'index.html';

}


function editBag() {

  /*
    Because the previous page contains
    your existing shopping drawer,
    simply return there.
  */

  window.location.href =
    'index.html';

}


/* =========================================================
   ESCAPE HTML
   Prevents product names / URLs from breaking markup
========================================================= */

function escapeHtml(
  value
) {

  const string =
    String(value ?? '');


  return string
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
  'DOMContentLoaded',
  () => {

    loadCart();


    renderOrderSummary();


    document.getElementById(
      'checkoutForm'
    ).addEventListener(
      'submit',
      handleSubmitOrder
    );


    document.getElementById(
      'promoForm'
    ).addEventListener(
      'submit',
      applyPromoCode
    );


    document.getElementById(
      'demoFillBtn'
    ).addEventListener(
      'click',
      handleDemoFill
    );


    document.getElementById(
      'showNotesBtn'
    ).addEventListener(
      'click',
      toggleNotes
    );


    document.getElementById(
      'backToStoreBtn'
    ).addEventListener(
      'click',
      backToStore
    );


    document.getElementById(
      'editBagBtn'
    ).addEventListener(
      'click',
      editBag
    );

  }
);