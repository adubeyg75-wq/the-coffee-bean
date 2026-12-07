/* The Coffee Bean — data.js
   Single source of truth for the menu, hours and contact details.
   Owner: edit the values below, save, and refresh the browser. No build step. */

window.COFFEE = {
  BRAND: {
    name: "The Coffee Bean",
    tagline: "Your Vasai hangout, one cup at a time.",
    // Other supplied options, kept for the owner:
    // "Spill the beans."
    // "Coffee, chess and good company."
  },

  CONTACT: {
    phoneDisplay: "+91 98239 94905",
    // TODO(owner): verify this phone number before publishing.
    phoneHref: "tel:+919823994905",
    whatsapp: "919823994905",
    whatsappText: "Hi, I'd like to book a table at The Coffee Bean",
    instagramVasai: "https://www.instagram.com/thecoffeebean_vasai/",
    instagramGass: "https://www.instagram.com/thecoffeebean_gass/",
    // TODO(owner): add the cafe's real Zomato profile URL. Left blank on purpose.
    zomato: "",
  },

  HOURS: {
    open: "10:00",
    close: "23:30",
    label: "Daily, 10:00 am – 11:30 pm",
    short: "Open daily 10 am – 11:30 pm",
  },

  OUTLETS: [
    {
      id: "vasai",
      name: "Vasai West",
      addressLines: ["Shop 16, 100 Feet Rd", "Vishwakarma Estate, Vasai West", "Vasai-Virar, Maharashtra 401202"],
      hoursKnown: true,
      hours: "Daily, 10:00 am – 11:30 pm",
      mapQuery: "The Coffee Bean, Shop 16, 100 Feet Rd, Vasai West, Vasai-Virar, Maharashtra 401202",
      todo: "",
    },
    {
      id: "gass",
      name: "Nalasopara West",
      addressLines: ["Gass Road, Nalasopara West"],
      hoursKnown: false,
      hours: "Hours to be confirmed",
      mapQuery: "The Coffee Bean, Gass Road, Nalasopara West",
      // TODO(owner): add the exact shop address and opening hours for outlet 2.
      todo: "Owner TODO: exact address and opening hours for the Gass Road outlet.",
    },
  ],

  CATEGORIES: [
    {
      key: "hot",
      label: "Hot Classics",
      art: "hot",
      blurb: "Filter coffee, espresso and slow, milky favourites.",
    },
    {
      key: "chilled",
      label: "Chilled Brews",
      art: "chilled",
      blurb: "Cold coffee, espresso mixers and iced lattes.",
    },
    {
      key: "frappe",
      label: "Frosty Frappes",
      art: "frappe",
      blurb: "Blended, frosty and finished with a straw.",
    },
    {
      key: "shakes",
      label: "Slurpy Shakes",
      art: "shakes",
      blurb: "Thick shakes for the long, slow evenings.",
    },
  ],

  /* Prices and sizes exactly as supplied by the cafe.
     TODO(owner): confirm the three bestsellers, and add a price + size for the
     Mango Shake (it was listed as a bestseller but not on the printed price list). */
  MENU: [
    { id: "filter-coffee", name: "Filter Coffee", category: "hot", volume: "120 ml", price: 25 },
    { id: "cafe-dalgona", name: "Cafe Dalgona", category: "hot", volume: "240 ml", price: 49 },
    { id: "espresso", name: "Espresso", category: "hot", volume: "30 ml", price: 59 },
    { id: "americano", name: "Americano", category: "hot", volume: "150 ml", price: 59 },
    { id: "cappuccino", name: "Cappuccino", category: "hot", volume: "240 ml", price: 79 },
    { id: "latte", name: "Latte", category: "hot", volume: "240 ml", price: 79 },
    { id: "hazelnut-latte", name: "Hazelnut Latte", category: "hot", volume: "240 ml", price: 99 },
    { id: "cafe-mocha", name: "Cafe Mocha", category: "hot", volume: "240 ml", price: 99 },
    { id: "cafe-bombon", name: "Cafe Bombon", category: "hot", volume: "90 ml", price: 79 },
    { id: "hot-chocolate", name: "Hot Chocolate", category: "hot", volume: "240 ml", price: 79 },
    { id: "marshmallow-hot-chocolate", name: "Marshmallow Hot Chocolate", category: "hot", volume: "", price: 99 },
    { id: "matcha-latte", name: "Matcha Latte", category: "hot", volume: "240 ml", price: 99 },

    { id: "velvet-iced-coffee", name: "Velvet Iced Coffee", category: "chilled", volume: "350 ml", price: 79 },
    { id: "orange-espresso", name: "Orange Espresso", category: "chilled", volume: "350 ml", price: 99 },
    { id: "cranberry-espresso", name: "Cranberry Espresso", category: "chilled", volume: "350 ml", price: 99 },
    { id: "classic-cold-coffee", name: "Classic Cold Coffee", category: "chilled", volume: "350 ml", price: 99, bestseller: true },
    { id: "caramel-cold-coffee", name: "Caramel Cold Coffee", category: "chilled", volume: "350 ml", price: 119 },
    { id: "mocha-cold-coffee", name: "Mocha Cold Coffee", category: "chilled", volume: "350 ml", price: 119 },
    { id: "coconut-cold-coffee", name: "Coconut Cold Coffee", category: "chilled", volume: "350 ml", price: 129 },
    { id: "hazelnut-cold-coffee", name: "Hazelnut Cold Coffee", category: "chilled", volume: "350 ml", price: 129, bestseller: true },
    { id: "boba-cold-coffee", name: "Boba Cold Coffee", category: "chilled", volume: "350 ml", price: 129 },
    { id: "matcha-iced-latte", name: "Matcha Iced Latte", category: "chilled", volume: "350 ml", price: 129 },

    { id: "cappuccino-frappe", name: "Cappuccino Frappe", category: "frappe", volume: "350 ml", price: 99 },
    { id: "hazelnut-frappe", name: "Hazelnut Frappe", category: "frappe", volume: "350 ml", price: 109 },
    { id: "strawberry-frappe", name: "Strawberry Frappe", category: "frappe", volume: "350 ml", price: 109 },
    { id: "chocolate-frappe", name: "Chocolate Frappe", category: "frappe", volume: "350 ml", price: 109 },
    { id: "chocochip-frappe", name: "Chocochip Frappe", category: "frappe", volume: "350 ml", price: 129 },
    { id: "mocha-frappe", name: "Mocha Frappe", category: "frappe", volume: "350 ml", price: 129 },

    { id: "chocochip-shake", name: "Chocochip Shake", category: "shakes", volume: "350 ml", price: 99 },
    { id: "caramel-shake", name: "Caramel Shake", category: "shakes", volume: "350 ml", price: 99 },
    { id: "strawberry-shake", name: "Strawberry Shake", category: "shakes", volume: "350 ml", price: 99 },
    { id: "oreo-shake", name: "Oreo Shake", category: "shakes", volume: "350 ml", price: 99 },
    {
      id: "mango-shake",
      name: "Mango Shake",
      category: "shakes",
      volume: "",
      price: null,
      bestseller: true,
      // TODO(owner): add the real price and size, then remove this note.
      todo: "Price and size to be confirmed by the owner.",
    },
  ],
};
