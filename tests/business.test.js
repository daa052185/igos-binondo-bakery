
/* =========================================
   IGO'S BINONDO BAKERY
   Automated Business Logic Tests
========================================= */

import test from "node:test";

import assert from "node:assert/strict";

import {

    CONFIG,
    money,
    earliestOrderTime,
    calculatePaymentDeadline,
    isValidSchedule

} from "../js/config.js";

import {

    calculateTotals

} from "../js/cart.js";

import {

    vegasTimestamp

} from "../js/checkout.js";

/* TEST 1 */

test("Currency is formatted correctly", () => {

    assert.equal(
        money(350),
        "$3.50"
    );

});

/* TEST 2 */

test("Orders below the minimum are rejected", () => {

    const result = calculateTotals({

        kuchay: 5

    });

    assert.equal(result.subtotal, 1750);

    assert.equal(result.minimumMet, false);

});

/* TEST 3 */

test("An exact $50 product order is accepted", () => {

    const result = calculateTotals({

        kuchay: 5,
        "monggo-pula": 5,
        hopia: 6

    });

    assert.equal(result.subtotal, 5000);

    assert.equal(result.minimumMet, true);

});

/* TEST 4 */

test("Delivery adds exactly $5", () => {

    const result = calculateTotals({

        hopia: 20

    }, "Delivery");

    assert.equal(result.delivery, 500);

    assert.equal(result.total, 5500);

});

/* TEST 5 */

test("Pickup has no additional fee", () => {

    const result = calculateTotals({

        hopia: 20

    }, "Pickup");

    assert.equal(result.delivery, 0);

    assert.equal(result.total, 5000);

});

/* TEST 6 */

test("Delivery fees do not count toward minimum order", () => {

    const result = calculateTotals({

        hopia: 18

    }, "Delivery");

    assert.equal(result.total, 5000);

    assert.equal(result.minimumMet, false);

});

/* TEST 7 */

test("Orders require seven full days of advance notice", () => {

    const now = Date.UTC(
        2026, 11, 14, 12, 0
    );

    const expected = now +
        7 * 24 * 60 * 60 * 1000;

    assert.equal(
        earliestOrderTime(now),
        expected
    );

    assert.equal(
        isValidSchedule(expected, now),
        true
    );

    assert.equal(
        isValidSchedule(expected - 1, now),
        false
    );

});

/* TEST 8 */

test("Payment is due exactly 48 hours before fulfillment", () => {

    const fulfillment = Date.UTC(
        2026, 11, 23, 20, 0
    );

    const expected = Date.UTC(
        2026, 11, 21, 20, 0
    );

    assert.equal(

        calculatePaymentDeadline(fulfillment),

        expected

    );

});

/* TEST 9 */

test("Invalid quantities are excluded", () => {

    const result = calculateTotals({

        kuchay: -5,
        hopia: 2.5,
        "monggo-pula": 101

    });

    assert.equal(result.subtotal, 0);

});

/* TEST 10 */

test("Unknown products are excluded", () => {

    const result = calculateTotals({

        unknown: 100

    });

    assert.equal(result.subtotal, 0);

});

/* TEST 11 */

test("Las Vegas winter time is converted correctly", () => {

    const result = vegasTimestamp(
        "2026-12-23",
        "12:00"
    );

    assert.equal(
        result,
        Date.UTC(2026, 11, 23, 20, 0)
    );

});

/* TEST 12 */

test("Las Vegas summer time is converted correctly", () => {

    const result = vegasTimestamp(
        "2027-07-15",
        "12:00"
    );

    assert.equal(
        result,
        Date.UTC(2027, 6, 15, 19, 0)
    );

});

/* TEST 13 */

test("Nonexistent daylight-saving times are rejected", () => {

    const result = vegasTimestamp(
        "2027-03-14",
        "02:30"
    );

    assert.equal(
        Number.isNaN(result),
        true
    );

});

/* TEST 14 */

test("Ambiguous daylight-saving times are rejected", () => {

    const result = vegasTimestamp(
        "2027-11-07",
        "01:30"
    );

    assert.equal(
        Number.isNaN(result),
        true
    );

});

/* TEST 15 */

test("Business configuration contains expected policies", () => {

    assert.equal(CONFIG.minimumOrder, 5000);

    assert.equal(CONFIG.deliveryFee, 500);

    assert.equal(CONFIG.advanceDays, 7);

    assert.equal(CONFIG.paymentHours, 48);

});
