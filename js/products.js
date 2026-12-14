
/* =========================================
   IGO'S BINONDO BAKERY
   Product Catalog
========================================= */

export const PRODUCTS = [

    {
        id: "kuchay",

        name: "Pan de Kuchay",

        chinese: "韭菜麵包",

        price: 350,

        image: "images/pan-de-kuchay.jpg",

        emoji: "🥯",

        description: "desc1",

        available: true
    },

    {
        id: "monggo-pula",

        name: "Pan de Monggo Pula",

        chinese: "紅豆麵包",

        price: 350,

        image: "images/pan-de-monggo-pula.jpg",

        emoji: "🍞",

        description: "desc2",

        available: true
    },

    {
        id: "hopia",

        name: "Hopiang Monggo",

        chinese: "綠豆餅",

        price: 250,

        image: "images/hopiang-monggo.jpg",

        emoji: "🥮",

        description: "desc3",

        available: true
    }

];

/* Find Product by ID */

export function getProduct(id) {

    return PRODUCTS.find(product => product.id === id);

}

/* Return Available Products */

export function getAvailableProducts() {

    return PRODUCTS.filter(product => product.available);

}
