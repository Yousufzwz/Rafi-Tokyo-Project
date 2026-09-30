/* =========================================================
   ORDER CONFIRMATION PAGE
   Vanilla JavaScript
   No React / No TypeScript / No external library
========================================================= */


/* =========================================================
   HELPERS
========================================================= */

function escapeHtml(value) {

  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

}


function money(value) {

  const number =
    Number(value) || 0;

  return `$${number.toFixed(2)}`;

}


/* =========================================================
   LOAD ORDER
========================================================= */

function loadLatestOrder() {

  try {

    const savedOrder =
      localStorage.getItem('latestOrder');

    if (!savedOrder) {
      return null;
    }

    const order =
      JSON.parse(savedOrder);

    return order;

  } catch (error) {

    console.error(
      'Unable to load order:',
      error
    );

    return null;

  }

}


/* =========================================================
   RENDER CUSTOMER / HEADER
========================================================= */

function renderHeader(order) {

  const shipping =
    order.shippingInfo || {};


  document.getElementById(
    'customerName'
  ).textContent =
    shipping.fullName || 'Customer';


  document.getElementById(
    'orderId'
  ).textContent =
    `#${order.orderId || '----'}`;


  document.getElementById(
    'amountDue'
  ).textContent =
    `USD ${money(order.total)}`;


  document.getElementById(
    'transitText'
  ).textContent =
    `Flight to ${shipping.country || 'your country'}`;

}


/* =========================================================
   RENDER SHIPPING ADDRESS
========================================================= */

function renderAddress(order) {

  const shipping =
    order.shippingInfo || {};


  document.getElementById(
    'addressName'
  ).textContent =
    shipping.fullName || '—';


  document.getElementById(
    'address1'
  ).textContent =
    shipping.address1 || '—';


  const address2 =
    document.getElementById(
      'address2'
    );


  if (shipping.address2) {

    address2.textContent =
      shipping.address2;

    address2.classList.remove(
      'hidden'
    );

  } else {

    address2.textContent = '';

    address2.classList.add(
      'hidden'
    );

  }


  const city =
    shipping.city || '';


  const postal =
    shipping.postalCode || '';


  let cityLine = '';


  if (city && postal) {

    cityLine =
      `${city}, ${postal}`;

  } else {

    cityLine =
      city || postal || '—';

  }


  document.getElementById(
    'addressCity'
  ).textContent =
    cityLine;


  document.getElementById(
    'addressCountry'
  ).textContent =
    shipping.country || '—';

}


/* =========================================================
   RENDER CONTACT
========================================================= */

function renderContact(order) {

  const shipping =
    order.shippingInfo || {};


  document.getElementById(
    'phone'
  ).textContent =
    shipping.phone || '—';


  document.getElementById(
    'email'
  ).textContent =
    shipping.email || '—';


  const notesBox =
    document.getElementById(
      'notesBox'
    );


  if (shipping.notes) {

    notesBox.textContent =
      `"${shipping.notes}"`;

    notesBox.classList.remove(
      'hidden'
    );

  } else {

    notesBox.textContent = '';

    notesBox.classList.add(
      'hidden'
    );

  }

}


/* =========================================================
   RENDER ITEMS
========================================================= */

function renderItems(order) {

  const container =
    document.getElementById(
      'orderItems'
    );


  const items =
    Array.isArray(order.items)
      ? order.items
      : [];


  if (!items.length) {

    container.innerHTML = `
      <div style="
        padding:20px;
        text-align:center;
        color:#78716c;
        font-size:12px;
      ">
        No items found in this order.
      </div>
    `;

    return;

  }


  container.innerHTML =
    items.map(
      item => {

        const title =
          item.title ||
          item.name ||
          'Product';


        const image =
          item.image || '';


        const quantity =
          Number(item.quantity) || 1;


        const price =
          Number(item.price) || 0;


        const lineTotal =
          price * quantity;


        const size =
          item.size || '';


        let metaParts = [];


        if (size) {

          metaParts.push(
            `Option: ${escapeHtml(size)}`
          );

        }


        metaParts.push(
          `Qty: <strong>${quantity}</strong>`
        );


        metaParts.push(
          `${money(price)} each`
        );


        return `

          <div class="order-item">

            <div class="order-item-left">

              <img
                src="${escapeHtml(image)}"
                alt="${escapeHtml(title)}"
                class="order-item-image"
                onerror="
                  this.style.visibility='hidden'
                "
              >


              <div class="order-item-info">

                <h4 class="order-item-title">
                  ${escapeHtml(title)}
                </h4>

                <div class="order-item-meta">

                  ${metaParts.join(' · ')}

                </div>

              </div>

            </div>


            <div class="order-item-price">

              ${money(lineTotal)}

            </div>

          </div>

        `;

      }
    ).join('');

}


/* =========================================================
   RENDER TOTALS
========================================================= */

function renderTotals(order) {

  const subtotal =
    Number(order.subtotal) || 0;


  const discount =
    Number(order.discount) || 0;


  const total =
    Number(order.total) || 0;


  document.getElementById(
    'receiptSubtotal'
  ).textContent =
    money(subtotal);


  document.getElementById(
    'receiptTotal'
  ).textContent =
    `USD ${money(total)}`;


  const discountRow =
    document.getElementById(
      'receiptDiscountRow'
    );


  if (discount > 0) {

    discountRow.classList.remove(
      'hidden'
    );


    document.getElementById(
      'receiptDiscount'
    ).textContent =
      `-${money(discount)}`;

  } else {

    discountRow.classList.add(
      'hidden'
    );

  }

}


/* =========================================================
   CONTINUE SHOPPING
========================================================= */

function continueShopping() {

  window.location.href =
    'index.html';

}


/* =========================================================
   PRINT
========================================================= */

function printReceipt() {

  window.print();

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
  'DOMContentLoaded',
  () => {

    const order =
      loadLatestOrder();


    /*
      No order found
    */

    if (!order) {

      document
        .getElementById(
          'confirmationPage'
        )
        .classList.add(
          'hidden'
        );


      document
        .getElementById(
          'noOrder'
        )
        .classList.remove(
          'hidden'
        );


      document
        .getElementById(
          'returnStoreBtn'
        )
        .addEventListener(
          'click',
          continueShopping
        );


      return;

    }


    /*
      Render order
    */

    renderHeader(order);

    renderAddress(order);

    renderContact(order);

    renderItems(order);

    renderTotals(order);


    /*
      Button events
    */

    document
      .getElementById(
        'continueShoppingBtn'
      )
      .addEventListener(
        'click',
        continueShopping
      );


    document
      .getElementById(
        'printReceiptBtn'
      )
      .addEventListener(
        'click',
        printReceipt
      );

  }
);