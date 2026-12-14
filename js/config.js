
/* =========================================
   IGO'S BINONDO BAKERY
   Business Configuration
========================================= */

export const CONFIG = Object.freeze({

    businessName: "Igo's Binondo Bakery",

    email: "daa052185@gmail.com",

    currency: "USD",

    timeZone: "America/Los_Angeles",

    // All monetary amounts are in cents.

    minimumOrder: 5000,

    deliveryFee: 500,

    pickupFee: 0,

    advanceDays: 7,

    paymentHours: 48,

    maximumQuantity: 100,

    paymentMethod: "Zelle",

    orderPrefix: "IGO",

    storageKeys: {
        cart: "igos-cart",
        language: "igos-language"
    }

});

/* Currency Formatting */

export function money(cents) {

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: CONFIG.currency
    }).format(cents / 100);

}

/* Calculate Minimum Advance Notice */

export function earliestOrderTime(now = Date.now()) {

    return now + CONFIG.advanceDays * 24 * 60 * 60 * 1000;

}

/* Calculate Payment Deadline */

export function calculatePaymentDeadline(fulfillmentTime) {

    return fulfillmentTime -
        CONFIG.paymentHours * 60 * 60 * 1000;

}

/* Validate Requested Schedule */

export function isValidSchedule(fulfillmentTime, now = Date.now()) {

    return Number.isFinite(fulfillmentTime) &&
        fulfillmentTime >= earliestOrderTime(now);

}
