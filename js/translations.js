
/* =========================================
   IGO'S BINONDO BAKERY
   Internationalization (i18n)
========================================= */

import { CONFIG, money } from "./config.js";

export const translations = {

    /* ENGLISH */

    en: {
        home: "Home",
        shop: "Shop",
        policy: "Ordering Guide",
        story: "Our Story",
        contact: "Contact",
        basket: "Basket",

        heritage: "Inspired by the heart of Binondo",
        heroTitle: "A Taste of Heritage.",
        heroText: "Traditional flavors. Timeless recipes. Filipino-Chinese baking made with care.",

        orderNow: "Preorder Your Favorites",

        value1: "✦ Traditional Filipino-Chinese Flavors",
        value2: "✦ Baked to Order",
        value3: "✦ Pickup & Delivery",

        collection: "Our Signature Collection",
        shopTitle: "From Our Bakery",
        shopText: "Choose your favorites and let us bake something special for you.",

        desc1: "Savory bread filled with fragrant Chinese chives.",
        desc2: "Soft bread with sweet red bean filling.",
        desc3: "Traditional flaky hopia with sweet mung bean filling.",

        unit: "/ piece",
        add: "Add to Basket",
        viewBasket: "View Basket & Schedule Order",

        policyTitle: "Good Things Take a Little Time!",

        policyIntro: "To give every order the care and attention it deserves, we kindly ask that you order at least {days} days in advance.",

        minimum: "Minimum Product Order",
        advance: "Days Advance Notice",
        deliveryFee: "Delivery Fee",
        paymentHours: "Hours Before Fulfillment: Payment Due",

        policyPayment: "Payment is made through Zelle. After reviewing your preorder, we will send an email and text message with payment instructions.",

        policyCancel: "To help us reserve your baking schedule, orders without full payment by the deadline will be cancelled. Thank you for your understanding!",

        preorder: "Bakery Preorder",
        checkoutTitle: "Let's Prepare Your Order",
        checkoutIntro: "A few little details before we get baking!",

        yourBasket: "Your Basket",
        empty: "Your basket is waiting for something delicious!",
        subtotal: "Subtotal",
        estimatedTotal: "Estimated Total",

        taxNotice: "Any applicable taxes will be confirmed before payment is requested.",

        continueShopping: "Continue Shopping",
        orderDetails: "Order Details",

        name: "Full Name",
        email: "Email Address",
        phone: "Mobile Phone",

        fulfillment: "How Would You Like Your Order?",
        pickup: "Pickup — Free",
        delivery: "Delivery — {fee}",

        street: "Delivery Address",
        city: "City",
        zip: "ZIP Code",

        deliveryNotice: "Delivery availability will be confirmed before payment is requested.",

        date: "Requested Date",
        time: "Requested Time",

        dateNotice: "Please allow at least {days} days. All times are Las Vegas local time. Your schedule is subject to confirmation.",

        notes: "Special Instructions (Optional)",

        paymentTitle: "A Little Note About Payment",

        paymentText: "No payment is collected on this website. We will send your Zelle instructions by email and text after reviewing your order. Payment is due {hours} hours before pickup or delivery.",

        dueDate: "Your Payment Deadline:",
        selectDate: "Select your requested date and time.",

        cancelNotice: "Full payment must be received by this deadline to keep your baking reservation. Unpaid orders will be cancelled. Thank you for helping us plan ahead!",

        agreement: "I understand the {minimum} minimum order, {days}-day advance notice, {fee} delivery fee if applicable, Zelle payment deadline and cancellation policy. My order is not confirmed until accepted and paid.",

        consent: "I agree to receive email and text messages regarding this order, including payment instructions and order updates.",

        submitOrder: "Submit My Preorder",

        submitNotice: "Submitting this request does not charge your account or guarantee availability. We look forward to baking for you!",

        storyTitle: "Two Cultures. One Bakery.",

        storyText: "Igo's Binondo Bakery celebrates the culinary traditions that bring Filipino and Chinese communities together. Inspired by Manila's historic Chinatown, our bakery honors familiar breads and pastries enjoyed across generations.",

        storyText2: "From savory kuchay bread to traditional hopia, every product is a celebration of heritage, family and community.",

        contactTitle: "We'd Love to Hear From You",

        contactText: "Questions about our pastries, special orders, delivery or wholesale? We would be delighted to hear from you.",

        allergy: "Please contact us about ingredients and allergens before ordering.",

        message: "Your Message",
        send: "Send Message",

        privacy: "Your information will be used to respond to your inquiry or fulfill your order.",

        remove: "Remove",
        added: "Added to your basket!",

        minimumMet: "Wonderful! You've reached our minimum order.",

        remaining: "Add {amount} more to reach our {minimum} minimum order.",

        minimumError: "Please reach the {minimum} minimum product order before submitting.",

        dateError: "Please choose a date and time at least {days} days in advance.",

        invalidDate: "Please choose a valid date and time.",

        quantityError: "Please choose a whole-number quantity between 1 and {max}.",

        limitError: "Please contact us for orders exceeding {max} pieces per product."
    },

    /* TAGALOG */

    tl: {
        home: "Tahanan",
        shop: "Mamili",
        policy: "Gabay sa Pag-order",
        story: "Aming Kuwento",
        contact: "Makipag-ugnayan",
        basket: "Basket",

        heritage: "Inspirasyon mula sa puso ng Binondo",
        heroTitle: "Lasang Pamana.",
        heroText: "Tradisyonal na lasa at mga resipeng minana. Tinapay at pastry na Pilipino-Tsino.",

        orderNow: "Magpaunang Order",

        value1: "✦ Tradisyonal na Lasang Pilipino-Tsino",
        value2: "✦ Ginagawa Ayon sa Order",
        value3: "✦ Pickup at Delivery",

        collection: "Mga Natatanging Produkto",
        shopTitle: "Mula sa Aming Panaderya",
        shopText: "Piliin ang inyong mga paborito at ihahanda namin ang mga ito para sa inyo.",

        desc1: "Malinamnam na tinapay na may palamang kuchay.",
        desc2: "Malambot na tinapay na may matamis na pulang monggo.",
        desc3: "Tradisyonal na hopia na may matamis na palamang monggo.",

        unit: "/ piraso",
        add: "Idagdag sa Basket",
        viewBasket: "Tingnan ang Basket at Iskedyul",

        policyTitle: "Ang Masarap ay Pinaghahandaan!",

        policyIntro: "Mangyaring umorder nang hindi bababa sa {days} araw bago ang pickup o delivery upang mapaghandaan namin ang inyong order.",

        minimum: "Minimum na Order",
        advance: "Araw na Paunang Abiso",
        deliveryFee: "Bayad sa Delivery",
        paymentHours: "Oras Bago ang Pickup o Delivery: Takdang Bayad",

        policyPayment: "Ang bayad ay sa pamamagitan ng Zelle. Magpapadala kami ng email at text na may mga tagubilin sa pagbabayad.",

        policyCancel: "Makakansela ang order kapag hindi natanggap ang buong bayad sa takdang oras. Maraming salamat sa inyong pag-unawa!",

        preorder: "Paunang Order",
        checkoutTitle: "Ihanda Natin ang Iyong Order",
        checkoutIntro: "Ilang detalye bago kami magsimulang maghanda!",

        yourBasket: "Iyong Basket",
        empty: "Wala pang laman ang iyong basket.",
        subtotal: "Subtotal",
        estimatedTotal: "Tinatayang Kabuuan",

        taxNotice: "Kukumpirmahin ang anumang naaangkop na buwis bago magbayad.",

        continueShopping: "Magpatuloy sa Pamimili",
        orderDetails: "Detalye ng Order",

        name: "Buong Pangalan",
        email: "Email Address",
        phone: "Numero ng Cellphone",

        fulfillment: "Paano Mo Gustong Matanggap ang Order?",
        pickup: "Pickup — Libre",
        delivery: "Delivery — {fee}",

        street: "Address ng Delivery",
        city: "Lungsod",
        zip: "ZIP Code",

        deliveryNotice: "Kukumpirmahin muna ang availability ng delivery bago magbayad.",

        date: "Petsa",
        time: "Oras",

        dateNotice: "Maglaan ng hindi bababa sa {days} araw. Oras ng Las Vegas ang ginagamit. Kukumpirmahin pa ang iskedyul.",

        notes: "Espesyal na Tagubilin (Opsyonal)",

        paymentTitle: "Paalala Tungkol sa Pagbabayad",

        paymentText: "Walang bayad na kinokolekta sa website. Magpapadala kami ng Zelle instructions sa email at text. Kailangang matanggap ang bayad {hours} oras bago ang pickup o delivery.",

        dueDate: "Takdang Oras ng Pagbabayad:",
        selectDate: "Piliin ang petsa at oras.",

        cancelNotice: "Kailangang matanggap ang buong bayad bago ang takdang oras. Makakansela ang hindi nabayarang order. Maraming salamat!",

        agreement: "Nauunawaan ko ang {minimum} minimum, {days} araw na paunang abiso, {fee} delivery fee kung naaangkop, takdang bayad sa Zelle at patakaran sa pagkansela. Hindi pa kumpirmado ang order hangga't hindi tinatanggap at nababayaran.",

        consent: "Sumasang-ayon akong makatanggap ng email at text tungkol sa aking order at pagbabayad.",

        submitOrder: "Ipadala ang Aking Order",

        submitNotice: "Walang awtomatikong bayad sa pagpapadala ng order. Kukumpirmahin pa ang availability. Maraming salamat!",

        storyTitle: "Dalawang Kultura. Isang Panaderya.",

        storyText: "Ipinagdiriwang ng Igo's Binondo Bakery ang mga tradisyong nagbubuklod sa mga Pilipino at Tsino. Inspirasyon namin ang mga lasa ng makasaysayang Chinatown ng Maynila.",

        storyText2: "Mula sa pan de kuchay hanggang sa hopia, ipinagdiriwang namin ang pamana, pamilya at komunidad.",

        contactTitle: "Makipag-ugnayan sa Amin",

        contactText: "May tanong tungkol sa aming mga produkto, espesyal na order, delivery o pakyawan? Ikagagalak naming makausap kayo.",

        allergy: "Magtanong muna tungkol sa mga sangkap at allergen bago umorder.",

        message: "Iyong Mensahe",
        send: "Ipadala ang Mensahe",

        privacy: "Gagamitin ang iyong impormasyon upang sagutin ang katanungan o ihanda ang order.",

        remove: "Alisin",
        added: "Naidagdag sa basket!",

        minimumMet: "Salamat! Naabot mo na ang minimum na order.",

        remaining: "Magdagdag pa ng {amount} upang maabot ang {minimum} minimum.",

        minimumError: "Kailangang umabot sa {minimum} ang order.",

        dateError: "Pumili ng petsa at oras na hindi bababa sa {days} araw mula ngayon.",

        invalidDate: "Pumili ng wastong petsa at oras.",

        quantityError: "Pumili ng buong bilang mula 1 hanggang {max}.",

        limitError: "Makipag-ugnayan para sa order na higit sa {max} piraso bawat produkto."
    },

    /* MANDARIN - TRADITIONAL CHINESE */

    zh: {
        home: "首頁",
        shop: "選購商品",
        policy: "訂購須知",
        story: "品牌故事",
        contact: "聯絡我們",
        basket: "購物籃",

        heritage: "源自馬尼拉岷倫洛的傳統風味",
        heroTitle: "傳承經典，品味家鄉。",
        heroText: "傳統風味，經典配方。用心製作菲華麵包與糕餅。",

        orderNow: "立即預訂",

        value1: "✦ 傳統菲華風味",
        value2: "✦ 接單後製作",
        value3: "✦ 自取及配送",

        collection: "招牌系列",
        shopTitle: "本店精選糕餅",
        shopText: "選擇您喜愛的糕餅，讓我們為您用心製作。",

        desc1: "香氣十足的韭菜餡麵包。",
        desc2: "柔軟麵包搭配香甜紅豆餡。",
        desc3: "酥皮傳統綠豆餅，內餡香甜。",

        unit: "/ 個",
        add: "加入購物籃",
        viewBasket: "查看購物籃及預約",

        policyTitle: "美味值得等待！",

        policyIntro: "為了用心準備每一份訂單，敬請至少提前{days}天預訂。",

        minimum: "最低商品訂購金額",
        advance: "天前預訂",
        deliveryFee: "配送費",
        paymentHours: "取貨或配送前付款時限（小時）",

        policyPayment: "本店使用 Zelle 收款。收到預訂後，我們將透過電子郵件及簡訊提供付款指示。",

        policyCancel: "為了妥善安排製作時間，未於付款期限前付清的訂單將被取消。感謝您的理解！",

        preorder: "糕餅預訂",
        checkoutTitle: "準備您的訂單",
        checkoutIntro: "請提供以下資料，讓我們為您準備美味糕餅！",

        yourBasket: "您的購物籃",
        empty: "您的購物籃目前是空的。",
        subtotal: "商品小計",
        estimatedTotal: "預計總金額",

        taxNotice: "適用稅費將於付款前確認。",

        continueShopping: "繼續選購",
        orderDetails: "訂單資料",

        name: "您的姓名",
        email: "電子郵件",
        phone: "手機號碼",

        fulfillment: "請選擇取貨方式",
        pickup: "自取 — 免費",
        delivery: "配送 — {fee}",

        street: "配送地址",
        city: "城市",
        zip: "郵遞區號",

        deliveryNotice: "配送服務將於付款前確認。",

        date: "預約日期",
        time: "預約時間",

        dateNotice: "請至少提前{days}天預訂。所有時間均為拉斯維加斯當地時間，預約須經確認。",

        notes: "特別要求（選填）",

        paymentTitle: "付款溫馨提醒",

        paymentText: "本網站不直接收款。審核訂單後，我們將透過電子郵件及簡訊提供 Zelle 付款指示。請於取貨或配送前{hours}小時付清款項。",

        dueDate: "您的付款期限：",
        selectDate: "請選擇預約日期及時間。",

        cancelNotice: "請於付款期限前付清款項，以保留您的預訂。逾期未付款的訂單將被取消。感謝您的配合！",

        agreement: "本人了解最低訂購金額為{minimum}、須提前{days}天預訂、配送費為{fee}（如適用），以及 Zelle 付款期限及取消政策。訂單須經接受並付清款項後方可確認。",

        consent: "本人同意接收與本次訂單及付款相關的電子郵件及簡訊。",

        submitOrder: "提交預訂",

        submitNotice: "提交預訂不會直接扣款，亦不代表訂單已確認。感謝您的支持！",

        storyTitle: "兩種文化，一家餅店。",

        storyText: "Igo's Binondo Bakery 致力於傳承菲律賓與華人的飲食文化。以馬尼拉歷史悠久的唐人街為靈感，呈現世代喜愛的麵包與糕餅。",

        storyText2: "從韭菜麵包到傳統綠豆餅，每一款產品都承載著文化、家庭與社區的情感。",

        contactTitle: "歡迎與我們聯絡",

        contactText: "歡迎查詢產品、特別訂單、配送及批發合作。",

        allergy: "訂購前如有食材或過敏原疑問，請先聯絡我們。",

        message: "您的留言",
        send: "發送留言",

        privacy: "您的資料將用於回覆查詢及處理訂單。",

        remove: "移除",
        added: "已加入購物籃！",

        minimumMet: "太好了！您已達到最低訂購金額。",

        remaining: "再選購 {amount} 即可達到{minimum}的最低訂購金額。",

        minimumError: "商品金額須至少達到{minimum}。",

        dateError: "請選擇至少{days}天後的日期及時間。",

        invalidDate: "請選擇有效的日期及時間。",

        quantityError: "請輸入1至{max}之間的整數。",

        limitError: "每款商品超過{max}個的訂單，請聯絡我們。"
    }
};

/* TEOCHEW - DIALECT ADAPTED */

translations.teo = {

    ...translations.zh,

    home: "主頁",
    shop: "買糕餅",
    story: "本店故事",

    heritage: "岷倫洛傳統好滋味",

    heroTitle: "食好味，念家鄉。",

    heroText: "歡迎光臨！菲華傳統麵包糕餅，用心製作。",

    orderNow: "來預訂",

    shopTitle: "本店好食糕餅",

    policyTitle: "好味值得等！",

    contactTitle: "歡迎聯絡本店"
};

/* HOKKIEN - DIALECT ADAPTED */

translations.hok = {

    ...translations.zh,

    shop: "買糕餅",
    story: "阮的故事",
    contact: "聯絡阮",

    heritage: "岷倫洛古早味",

    heroTitle: "古早好滋味。",

    heroText: "逐家好！用心做的菲華傳統麵包佮糕餅。",

    orderNow: "來預訂",

    shopTitle: "阮的招牌糕餅",

    policyTitle: "好食的物件值得等！",

    contactTitle: "歡迎聯絡阮"
};

/* LANGUAGE SETTINGS */

export const languageCodes = {

    en: "en",
    tl: "tl",
    zh: "zh-Hant",
    teo: "nan-Hant",
    hok: "nan-Hant"

};

let currentLanguage = "en";

try {

    const saved = localStorage.getItem(
        CONFIG.storageKeys.language
    );

    if (Object.hasOwn(translations, saved)) {
        currentLanguage = saved;
    }

} catch (error) {
    currentLanguage = "en";
}

/* TRANSLATION FUNCTION */

export function t(key, variables = {}) {

    const text = translations[currentLanguage][key]
        || translations.en[key]
        || key;

    const values = {

        minimum: money(CONFIG.minimumOrder),
        fee: money(CONFIG.deliveryFee),
        days: CONFIG.advanceDays,
        hours: CONFIG.paymentHours,
        max: CONFIG.maximumQuantity,

        ...variables

    };

    return text.replace(
        /\{(\w+)\}/g,
        (match, name) => values[name] ?? match
    );

}

/* GET CURRENT LANGUAGE */

export function getLanguage() {

    return currentLanguage;

}

/* CHANGE LANGUAGE */

export function setLanguage(language) {

    if (!Object.hasOwn(translations, language)) {
        language = "en";
    }

    currentLanguage = language;

    document.documentElement.lang =
        languageCodes[language];

    try {

        localStorage.setItem(
            CONFIG.storageKeys.language,
            language
        );

    } catch (error) {}

    document.querySelectorAll("[data-i18n]")
        .forEach(element => {

            element.textContent =
                t(element.dataset.i18n);

        });

}
