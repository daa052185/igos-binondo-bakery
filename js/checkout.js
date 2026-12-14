
/* =========================================
   IGO'S BINONDO BAKERY
   Checkout and Order Processing
========================================= */

import {

    CONFIG,
    money,
    earliestOrderTime,
    calculatePaymentDeadline,
    isValidSchedule

} from "./config.js";

import {

    getTotals,
    getOrderSummary

} from "./cart.js";

import {

    t,
    getLanguage

} from "./translations.js";

const $ = id => document.getElementById(id);

/* LAS VEGAS TIME ZONE */

function zonedParts(date) {

    const formatter = new Intl.DateTimeFormat(

        "en-CA",

        {
            timeZone: CONFIG.timeZone,
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hourCycle: "h23"
        }

    );

    const parts = {};

    formatter.formatToParts(date).forEach(part => {

        if (part.type !== "literal") {

            parts[part.type] = part.value;

        }

    });

    return parts;

}

/* FORMAT LAS VEGAS DATE */

export function vegasDateString(date) {

    const p = zonedParts(date);

    return `${p.year}-${p.month}-${p.day}`;

}

/* CONVERT LOCAL DATE TO TIMESTAMP */

export function vegasTimestamp(dateString, timeString) {

    if (!dateString || !timeString) {
        return NaN;
    }

    if (
        !/^\d{4}-\d{2}-\d{2}$/.test(dateString) ||
        !/^\d{2}:\d{2}$/.test(timeString)
    ) {
        return NaN;
    }

    const [year, month, day] =
        dateString.split("-").map(Number);

    const [hour, minute] =
        timeString.split(":").map(Number);

    const target = Date.UTC(
        year,
        month - 1,
        day,
        hour,
        minute,
        0
    );

    if (!Number.isFinite(target)) {
        return NaN;
    }

    let guess = target;

    for (let i = 0; i < 4; i++) {

        const p = zonedParts(new Date(guess));

        const represented = Date.UTC(

            Number(p.year),
            Number(p.month) - 1,
            Number(p.day),
            Number(p.hour),
            Number(p.minute),
            Number(p.second)

        );

        guess += target - represented;

    }

    const check = zonedParts(new Date(guess));

    const checkDate =
        `${check.year}-${check.month}-${check.day}`;

    const checkTime =
        `${check.hour}:${check.minute}`;

    if (
        checkDate !== dateString ||
        checkTime !== timeString
    ) {

        return NaN;

    }

    // Reject ambiguous times during the
    // autumn daylight-saving transition.

    for (const offset of [-3600000, 3600000]) {

        const alternative = zonedParts(
            new Date(guess + offset)
        );

        const alternativeDate =
            `${alternative.year}-${alternative.month}-${alternative.day}`;

        const alternativeTime =
            `${alternative.hour}:${alternative.minute}`;

        if (
            alternativeDate === dateString &&
            alternativeTime === timeString
        ) {

            return NaN;

        }

    }

    return guess;

}

/* DISPLAY FORMATTED DATE */

export function formatDate(timestamp, englishOnly = false) {

    const language = getLanguage();

    const locale = englishOnly
        ? "en-US"
        : language === "tl"
            ? "fil-PH"
            : ["zh", "teo", "hok"].includes(language)
                ? "zh-TW"
                : "en-US";

    return new Intl.DateTimeFormat(locale, {

        timeZone: CONFIG.timeZone,

        dateStyle: "full",

        timeStyle: "short"

    }).format(new Date(timestamp)) + " (Las Vegas)";

}

/* SET EARLIEST ORDER DATE */

export function setMinimumDate() {

    $("orderDate").min = vegasDateString(

        new Date(earliestOrderTime())

    );

}

/* GET SELECTED DATE AND TIME */

function selectedOrderTime() {

    return vegasTimestamp(

        $("orderDate").value,

        $("orderTime").value

    );

}

/* UPDATE PAYMENT DEADLINE */

export function updatePaymentDeadline() {

    $("orderError").textContent = "";

    const scheduledTime = selectedOrderTime();

    if (!Number.isFinite(scheduledTime)) {

        $("paymentDeadline").textContent =
            $("orderDate").value && $("orderTime").value
                ? t("invalidDate")
                : t("selectDate");

        $("paymentDeadlineField").value = "";

        return;

    }

    if (!isValidSchedule(scheduledTime)) {

        $("paymentDeadline").textContent =
            t("dateError");

        $("paymentDeadlineField").value = "";

        return;

    }

    const deadline =
        calculatePaymentDeadline(scheduledTime);

    $("paymentDeadline").textContent =
        formatDate(deadline);

    $("paymentDeadlineField").value =
        formatDate(deadline, true);

}

/* UPDATE DELIVERY ADDRESS REQUIREMENTS */

export function updateFulfillmentFields() {

    const isDelivery =
        $("fulfillment").value === "Delivery";

    $("addressFields").hidden = !isDelivery;

    ["street", "city", "zip"].forEach(id => {

        $(id).required = isDelivery;

        $(id).disabled = !isDelivery;

    });

}

/* GENERATE UNIQUE ORDER REFERENCE */

function generateOrderReference() {

    const date = vegasDateString(
        new Date()
    ).replaceAll("-", "");

    const random = Array.from(

        crypto.getRandomValues(
            new Uint8Array(5)
        ),

        value => value
            .toString(16)
            .padStart(2, "0")

    ).join("").toUpperCase();

    return `${CONFIG.orderPrefix}-${date}-${random}`;

}

/* VALIDATE AND PREPARE ORDER */

export function handleOrderSubmit(event) {

    $("orderError").textContent = "";

    const fulfillment =
        $("fulfillment").value;

    const totals =
        getTotals(fulfillment);

    if (!totals.minimumMet) {

        event.preventDefault();

        $("orderError").textContent =
            t("minimumError");

        return;

    }

    const scheduledTime =
        selectedOrderTime();

    if (!Number.isFinite(scheduledTime)) {

        event.preventDefault();

        $("orderError").textContent =
            t("invalidDate");

        return;

    }

    if (!isValidSchedule(scheduledTime)) {

        event.preventDefault();

        $("orderError").textContent =
            t("dateError");

        return;

    }

    const deadline =
        calculatePaymentDeadline(scheduledTime);

    const reference =
        generateOrderReference();

    /* POPULATE ORDER EMAIL */

    $("orderReference").value =
        reference;

    $("orderSubject").value =
        "NEW PREORDER - " + reference;

    $("orderItemsField").value =
        getOrderSummary();

    $("orderSubtotalField").value =
        money(totals.subtotal);

    $("orderDeliveryField").value =
        money(totals.delivery);

    $("orderTotalField").value =
        money(totals.total);

    $("paymentDeadlineField").value =
        formatDate(deadline, true);

    $("fulfillmentField").value =
        formatDate(scheduledTime, true);

    $("customerLanguage").value =
        getLanguage();

    /*
       Submit the form to FormSubmit.

       The order is a REQUEST, not a confirmed
       or paid order.

       The basket is retained in case the
       external submission fails.

       Zelle payment verification and
       cancellation remain administrative
       responsibilities.
    */

    $("submitOrder").disabled = true;

}
