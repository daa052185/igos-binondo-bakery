
/* =========================================
   IGO'S BINONDO BAKERY
   Shopping Cart Engine
========================================= */

import { CONFIG, money } from "./config.js";

import {
    getProduct,
    getAvailableProducts
} from "./products.js";

let cart = {};

/* RESTORE SAVED CART */

try {

    const saved = JSON.parse(
        localStorage.getItem(
            CONFIG.storageKeys.cart
        ) || "{}"
    );

    getAvailableProducts().forEach(product => {

        const quantity = Number(
            saved?.[product.id]
        );

        if (
            Number.isInteger(quantity) &&
            quantity > 0 &&
            quantity <= CONFIG.maximumQuantity
        ) {

            cart[product.id] = quantity;

        }

    });

} catch (error) {

    cart = {};

}

/* SAVE CART */

function saveCart() {

    try {

        localStorage.setItem(
            CONFIG.storageKeys.cart,
            JSON.stringify(cart)
        );

    } catch (error) {}

}

/* GET CART */

export function getCart() {

    return { ...cart };

}

/* ADD PRODUCT */

export function addItem(id, quantity = 1) {

    const product = getProduct(id);

    if (!product || !product.available) {

        return {
            success: false,
            error: "quantityError"
        };

    }

    if (
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > CONFIG.maximumQuantity
    ) {

        return {
            success: false,
            error: "quantityError"
        };

    }

    const newQuantity =
        (cart[id] || 0) + quantity;

    if (newQuantity > CONFIG.maximumQuantity) {

        return {
            success: false,
            error: "limitError"
        };

    }

    cart[id] = newQuantity;

    saveCart();

    return { success: true };

}

/* CHANGE PRODUCT QUANTITY */

export function changeQuantity(id, change) {

    if (!getProduct(id)?.available ||
        !Number.isInteger(change)) {

        return {
            success: false,
            error: "quantityError"
        };

    }

    const quantity =
        (cart[id] || 0) + change;

    if (quantity > CONFIG.maximumQuantity) {

        return {
            success: false,
            error: "limitError"
        };

    }

    if (quantity <= 0) {

        delete cart[id];

    } else {

        cart[id] = quantity;

    }

    saveCart();

    return { success: true };

}

/* REMOVE PRODUCT */

export function removeItem(id) {

    delete cart[id];

    saveCart();

}

/* CLEAR CART */

export function clearCart() {

    cart = {};

    saveCart();

}

/* CALCULATE TOTALS */

export function calculateTotals(
    items,
    fulfillment = "Pickup"
) {

    let subtotal = 0;
    let count = 0;

    getAvailableProducts().forEach(product => {

        const quantity = Number(
            items[product.id] || 0
        );

        if (
            Number.isInteger(quantity) &&
            quantity > 0 &&
            quantity <= CONFIG.maximumQuantity
        ) {

            subtotal += product.price * quantity;

            count += quantity;

        }

    });

    const delivery =
        fulfillment === "Delivery"
            ? CONFIG.deliveryFee
            : CONFIG.pickupFee;

    return {

        subtotal,

        delivery,

        count,

        total: subtotal + delivery,

        minimumMet:
            subtotal >= CONFIG.minimumOrder,

        remaining:
            Math.max(
                0,
                CONFIG.minimumOrder - subtotal
            )

    };

}

/* GET CURRENT CART TOTALS */

export function getTotals(fulfillment = "Pickup") {

    return calculateTotals(cart, fulfillment);

}

/* GENERATE EMAIL ORDER SUMMARY */

export function getOrderSummary() {

    return getAvailableProducts()

        .filter(product => cart[product.id] > 0)

        .map(product => {

            const quantity = cart[product.id];

            const total = product.price * quantity;

            return (
                `${product.name} | ` +
                `Qty: ${quantity} | ` +
                `Unit: ${money(product.price)} | ` +
                `Total: ${money(total)}`
            );

        })

        .join("\n");

}
