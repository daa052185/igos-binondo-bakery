
/* =========================================
   IGO'S BINONDO BAKERY
   Main Application Controller
========================================= */

import {

    CONFIG,
    money

} from "./config.js";

import {

    getAvailableProducts

} from "./products.js";

import {

    t,
    getLanguage,
    setLanguage

} from "./translations.js";

import {

    getCart,
    addItem,
    changeQuantity,
    removeItem,
    getTotals

} from "./cart.js";

import {

    setMinimumDate,
    updatePaymentDeadline,
    updateFulfillmentFields,
    handleOrderSubmit

} from "./checkout.js";

const $ = id => document.getElementById(id);

let toastTimer;

/* TOAST NOTIFICATIONS */

function showToast(message) {

    $("toast").textContent = message;

    $("toast").hidden = false;

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        $("toast").hidden = true;

    }, 3000);

}

/* RENDER PRODUCT CATALOG */

function renderProducts() {

    const products = getAvailableProducts();

    const previousQuantities = {};

    products.forEach(product => {

        const input = $("qty-" + product.id);

        if (input) {

            previousQuantities[product.id] =
                input.value;

        }

    });

    $("productList").innerHTML = products.map(product => `

        <article class="product">

            <div class="product-photo">

                <span aria-hidden="true">
                    ${product.emoji}
                </span>

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy">

            </div>

            <div class="product-body">

                <h3>${product.name}</h3>

                <div class="chinese-name">
                    ${product.chinese}
                </div>

                <p class="description">
                    ${t(product.description)}
                </p>

                <div class="price">

                    ${money(product.price)}

                    <span class="unit">
                        ${t("unit")}
                    </span>

                </div>

                <div class="order-controls">

                    <input
                        type="number"
                        id="qty-${product.id}"
                        min="1"
                        max="${CONFIG.maximumQuantity}"
                        step="1"
                        value="1"
                        aria-label="${product.name} quantity">

                    <button
                        type="button"
                        class="btn"
                        data-add="${product.id}">

                        ${t("add")}

                    </button>

                </div>

            </div>

        </article>

    `).join("");

    /* Hide missing product images */

    $("productList").querySelectorAll("img")
        .forEach(image => {

            image.addEventListener("error", () => {

                image.hidden = true;

            });

            if (image.complete && image.naturalWidth === 0) {

                image.hidden = true;

            }

        });

    /* Restore previously selected quantities */

    products.forEach(product => {

        if (previousQuantities[product.id]) {

            $("qty-" + product.id).value =
                previousQuantities[product.id];

        }

    });

}

/* RENDER SHOPPING CART */

function renderCart() {

    const cart = getCart();

    const items = getAvailableProducts()
        .filter(product => cart[product.id] > 0);

    if (items.length === 0) {

        $("cartItems").innerHTML =
            `<p class="notice">${t("empty")}</p>`;

    } else {

        $("cartItems").innerHTML = items.map(product => `

            <div class="cart-row">

                <div class="cart-row-top">

                    <strong>${product.name}</strong>

                    <strong>
                        ${money(
                            product.price * cart[product.id]
                        )}
                    </strong>

                </div>

                <div class="notice">

                    ${money(product.price)} ${t("unit")}

                </div>

                <div class="cart-controls">

                    <button
                        type="button"
                        class="small-button"
                        data-minus="${product.id}"
                        aria-label="Decrease ${product.name}">

                        −

                    </button>

                    <strong>${cart[product.id]}</strong>

                    <button
                        type="button"
                        class="small-button"
                        data-plus="${product.id}"
                        aria-label="Increase ${product.name}">

                        +

                    </button>

                    <button
                        type="button"
                        class="remove-button"
                        data-remove="${product.id}">

                        ${t("remove")}

                    </button>

                </div>

            </div>

        `).join("");

    }

    const totals = getTotals(
        $("fulfillment").value
    );

    $("cartCount").textContent =
        totals.count;

    $("subtotal").textContent =
        money(totals.subtotal);

    $("deliveryTotal").textContent =
        money(totals.delivery);

    $("grandTotal").textContent =
        money(totals.total);

    const progress = Math.min(

        100,

        totals.subtotal /
        CONFIG.minimumOrder * 100

    );

    $("progressFill").style.width =
        progress + "%";

    $("progressBar").setAttribute(

        "aria-valuenow",

        Math.round(progress)

    );

    $("minimumMessage").classList.toggle(

        "minimum-met",

        totals.minimumMet

    );

    $("minimumMessage").textContent =
        totals.minimumMet

            ? t("minimumMet")

            : t("remaining", {

                amount: money(totals.remaining)

            });

    $("submitOrder").disabled =
        !totals.minimumMet;

    $("orderError").textContent = "";

}

/* LANGUAGE CONTROLLER */

function applyLanguage(language) {

    setLanguage(language);

    $("language").value = getLanguage();

    renderProducts();

    renderCart();

    updatePaymentDeadline();

}

/* PRODUCT EVENT LISTENERS */

$("productList").addEventListener(

    "click",

    event => {

        const button =
            event.target.closest("[data-add]");

        if (!button) return;

        const id = button.dataset.add;

        const quantity = Number(
            $("qty-" + id).value
        );

        const result = addItem(id, quantity);

        if (!result.success) {

            showToast(t(result.error));

            return;

        }

        renderCart();

        showToast(t("added"));

    }

);

/* CART EVENT LISTENERS */

$("cartItems").addEventListener(

    "click",

    event => {

        const button =
            event.target.closest("button");

        if (!button) return;

        let result;

        if (button.dataset.minus) {

            result = changeQuantity(
                button.dataset.minus,
                -1
            );

        }

        if (button.dataset.plus) {

            result = changeQuantity(
                button.dataset.plus,
                1
            );

        }

        if (button.dataset.remove) {

            removeItem(button.dataset.remove);

        }

        if (result && !result.success) {

            showToast(t(result.error));

            return;

        }

        renderCart();

    }

);

/* LANGUAGE SELECTOR */

$("language").addEventListener(

    "change",

    event => applyLanguage(event.target.value)

);

/* DELIVERY OR PICKUP */

$("fulfillment").addEventListener(

    "change",

    () => {

        updateFulfillmentFields();

        renderCart();

    }

);

/* ORDER SCHEDULING */

$("orderDate").addEventListener(

    "change",

    updatePaymentDeadline

);

$("orderTime").addEventListener(

    "change",

    updatePaymentDeadline

);

/* ORDER SUBMISSION */

$("orderForm").addEventListener(

    "submit",

    handleOrderSubmit

);

/* RESTORE PAGE STATE */

window.addEventListener("pageshow", () => {

    setMinimumDate();

    renderCart();

    updatePaymentDeadline();

});

/* INITIALIZE APPLICATION */

function initializeApp() {

    $("year").textContent =
        new Date().getFullYear();

    $("policyMinimum").textContent =
        money(CONFIG.minimumOrder);

    $("policyDays").textContent =
        CONFIG.advanceDays;

    $("policyDelivery").textContent =
        money(CONFIG.deliveryFee);

    $("policyHours").textContent =
        CONFIG.paymentHours;

    const formEndpoint =
        `https://formsubmit.co/${CONFIG.email}`;

    $("orderForm").action = formEndpoint;

    $("contactForm").action = formEndpoint;

    setMinimumDate();

    updateFulfillmentFields();

    applyLanguage(getLanguage());

}

initializeApp();
