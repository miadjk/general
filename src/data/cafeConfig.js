/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CAFÉ CONFIGURATION — the ONLY file you need to edit per café.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Everything on the site (name, colors, menu, photos, hours, map…) is read
 *  from this object. To prepare a demo for a new café:
 *
 *    1. Duplicate this file (e.g. keep a copy as `cafeConfig.halfmoon.js`).
 *    2. Put that café's photos in their OWN folder: /public/images/<cafe-slug>/
 *       and point every `image` path below at that folder.
 *    3. Replace the business info, menu and prices with VERIFIED details only.
 *    4. Delete any sample products, featured items or gallery photos you are
 *       not replacing — never leave one café's data in another café's demo.
 *
 *  ⚠️  Everything below is FICTIONAL SAMPLE DATA. "Halfmoon Coffee Co." is not
 *      a real business; photos are royalty-free Unsplash images used as
 *      placeholders.
 */

const IMG = "/images/sample-cafe"; // ← change per café

const cafeConfig = {
  // ── Brand ────────────────────────────────────────────────────────────────
  slug: "sample-cafe",
  name: "Halfmoon",
  nameSuffix: "Coffee Co.", // shown in the editorial serif next to the name; "" to hide
  tagline: "Slow mornings, good coffee.",
  established: "Est. 2019",
  shortDescription:
    "A neighborhood café for unhurried espresso, small-batch pastries and the kind of corner table you keep coming back to.",
  heroDescription:
    "We roast in small batches, bake every morning and pour every cup like it's the only one we'll make today.",

  // Brand colors — every color on the site comes from these values.
  colors: {
    cream: "#F8F4ED", // page background
    beige: "#EADCCB", // soft panels
    brown: "#684839", // primary / buttons
    latte: "#B98F79", // accents
    pink: "#D9AFAE", // highlights
    white: "#FFFFFF",
    ink: "#292522", // body text
  },

  currency: { code: "PHP", locale: "en-PH" }, // e.g. { code: "USD", locale: "en-US" }

  // ── SEO ──────────────────────────────────────────────────────────────────
  seo: {
    siteUrl: "http://localhost:3000", // set to the deployed demo URL
    title: "Halfmoon Coffee Co. — Website Concept",
    description:
      "Unofficial website design concept for a neighborhood specialty coffee shop: menu, gallery and visiting information.",
  },

  // ── Hero ─────────────────────────────────────────────────────────────────
  hero: {
    eyebrow: "Specialty coffee & bakery",
    image: { src: `${IMG}/hero-interior.jpg`, alt: "Sunlit café interior with wooden tables and hanging plants" },
    accentImage: { src: `${IMG}/hero-pour.jpg`, alt: "Barista pouring latte art into a white cup" },
    primaryCta: { label: "Explore Our Menu", href: "#menu" },
    secondaryCta: { label: "Find Us", href: "#visit" },
    badgeSymbol: "☾", // character in the center of the spinning badge ("" to hide)
  },

  // ── Navigation ───────────────────────────────────────────────────────────
  nav: [
    { label: "Home", href: "#home" },
    { label: "Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery" },
    { label: "Visit Us", href: "#visit" },
  ],
  navCta: { label: "Explore Menu", href: "#menu" },

  // ── Menu ─────────────────────────────────────────────────────────────────
  menuIntro: {
    eyebrow: "The Menu",
    title: "Made to order, every time.",
    description: "Espresso drinks, cold cups, bakes from the morning oven and a few things worth staying for.",
  },
  categories: [
    { id: "hot-coffee", label: "Hot Coffee" },
    { id: "iced-coffee", label: "Iced Coffee" },
    { id: "non-coffee", label: "Non-Coffee" },
    { id: "specialty", label: "Specialty Drinks" },
    { id: "frappes", label: "Frappes" },
    { id: "pastries", label: "Pastries & Desserts" },
    { id: "food", label: "Food & Snacks" },
  ],
  products: [
    // Hot Coffee
    { id: "americano", category: "hot-coffee", name: "Americano", description: "Double espresso over hot water. Clean, bright and simple.", price: 110, image: `${IMG}/americano.jpg` },
    { id: "cappuccino", category: "hot-coffee", name: "Cappuccino", description: "Equal parts espresso, steamed milk and velvety foam.", price: 140, image: `${IMG}/cappuccino.jpg` },
    { id: "cafe-latte", category: "hot-coffee", name: "Café Latte", description: "Our house espresso with silky steamed milk.", price: 145, image: `${IMG}/cafe-latte.jpg` },
    { id: "flat-white", category: "hot-coffee", name: "Flat White", description: "Ristretto shots with a thin, glossy layer of microfoam.", price: 150, image: `${IMG}/flat-white.jpg` },
    { id: "cortado", category: "hot-coffee", name: "Cortado", description: "Espresso cut with a splash of warm milk. Small but mighty.", price: 125, image: `${IMG}/cortado.jpg` },

    // Iced Coffee
    { id: "iced-latte", category: "iced-coffee", name: "Iced Latte", description: "Espresso poured over cold milk and plenty of ice.", price: 155, image: `${IMG}/iced-latte.jpg` },
    { id: "iced-spanish-latte", category: "iced-coffee", name: "Iced Spanish Latte", description: "Sweetened condensed milk, cold milk and a double shot.", price: 165, image: `${IMG}/iced-spanish-latte.jpg` },

    // Non-Coffee
    { id: "matcha-latte", category: "non-coffee", name: "Matcha Latte", description: "Ceremonial-grade matcha whisked into steamed milk.", price: 165, image: `${IMG}/matcha-latte.jpg` },
    { id: "earl-grey", category: "non-coffee", name: "Earl Grey Tea", description: "Loose-leaf black tea with bergamot, served by the pot.", price: 110, image: `${IMG}/earl-grey.jpg` },
    { id: "lemon-iced-tea", category: "non-coffee", name: "Lemon Iced Tea", description: "House-brewed black tea, fresh lemon and a little sugar.", price: 95, image: `${IMG}/lemon-iced-tea.jpg` },
    { id: "strawberry-lemonade", category: "non-coffee", name: "Strawberry Lemonade", description: "Muddled strawberries, lime and sparkling lemonade.", price: 130, image: `${IMG}/strawberry-lemonade.jpg` },
    { id: "milk-tea", category: "non-coffee", name: "Brown Sugar Milk Tea", description: "Assam tea, fresh milk and chewy brown sugar pearls.", price: 140, image: `${IMG}/milk-tea.jpg` },
    { id: "orange-juice", category: "non-coffee", name: "Fresh Orange Juice", description: "Squeezed to order. Nothing added.", price: 120, image: `${IMG}/orange-juice.jpg` },

    // Specialty
    { id: "honey-oat-latte", category: "specialty", name: "Honey Oat Latte", description: "Oat milk, wildflower honey and a pinch of cinnamon.", price: 175, image: `${IMG}/honey-oat-latte.jpg` },
    { id: "sea-salt-latte", category: "specialty", name: "Sea Salt Caramel Latte", description: "House caramel, flaky salt and a double ristretto.", price: 180, image: `${IMG}/sea-salt-latte.jpg` },
    { id: "pour-over", category: "specialty", name: "Single-Origin Pour Over", description: "Rotating single-origin beans, brewed slowly by hand.", price: 200, image: `${IMG}/pour-over.jpg` },
    { id: "hibiscus-cooler", category: "specialty", name: "Hibiscus Citrus Cooler", description: "Cold-steeped hibiscus, grapefruit and fresh mint.", price: 150, image: `${IMG}/hibiscus-tea.jpg` },
    { id: "mango-cream", category: "specialty", name: "Mango Cream Shake", description: "Ripe mango blended with milk and a touch of cream.", price: 160, image: `${IMG}/mango-cream.jpg` },

    // Frappes
    { id: "cookies-cream-frappe", category: "frappes", name: "Cookies & Cream Frappe", description: "Blended cream, crushed chocolate cookies, whipped top.", price: 175, image: `${IMG}/cookies-cream-frappe.jpg` },
    { id: "mocha-frappe", category: "frappes", name: "Mocha Frappe", description: "Espresso, dark chocolate and milk blended over ice.", price: 170, image: `${IMG}/mocha-frappe.jpg` },
    { id: "java-chip-frappe", category: "frappes", name: "Java Chip Frappe", description: "Coffee frappe with chocolate chips and a cocoa dusting.", price: 180, image: `${IMG}/java-chip-frappe.jpg` },
    { id: "choco-overload-frappe", category: "frappes", name: "Chocolate Overload", description: "Triple chocolate, whipped cream and a drizzle of fudge.", price: 190, image: `${IMG}/choco-overload-frappe.jpg` },

    // Pastries & Desserts
    { id: "croissant", category: "pastries", name: "Butter Croissant", description: "Laminated in-house over three days. Flaky and golden.", price: 95, image: `${IMG}/croissant.jpg` },
    { id: "cookies", category: "pastries", name: "Chocolate Chip Cookie", description: "Brown butter dough, dark chocolate chunks, sea salt.", price: 65, image: `${IMG}/cookies.jpg` },
    { id: "donuts", category: "pastries", name: "Glazed Donuts", description: "Brioche donuts with chocolate glaze and sprinkles.", price: 75, image: `${IMG}/donuts.jpg` },
    { id: "chocolate-cake", category: "pastries", name: "Chocolate Fudge Cake", description: "Layers of dark sponge and whipped chocolate ganache.", price: 165, image: `${IMG}/chocolate-cake.jpg` },
    { id: "panna-cotta", category: "pastries", name: "Strawberry Panna Cotta", description: "Vanilla bean cream topped with macerated strawberries.", price: 140, image: `${IMG}/panna-cotta.jpg` },
    { id: "brownies", category: "pastries", name: "Fudge Brownie", description: "Dense, crackly-topped and studded with toasted nuts.", price: 85, image: `${IMG}/brownies.jpg` },

    // Food & Snacks
    { id: "egg-toast", category: "food", name: "Avocado Egg Toast", description: "Sourdough, smashed avocado, fried egg, chili flakes.", price: 245, image: `${IMG}/egg-toast.jpg` },
    { id: "pancakes", category: "food", name: "Buttermilk Pancakes", description: "Fluffy stack with banana, blueberries and maple.", price: 225, image: `${IMG}/pancakes.jpg` },
    { id: "french-toast", category: "food", name: "Brioche French Toast", description: "Custard-soaked brioche, berries and powdered sugar.", price: 235, image: `${IMG}/french-toast.jpg` },
    { id: "crepes", category: "food", name: "Citrus Crêpes", description: "Thin crêpes with orange butter and whipped ricotta.", price: 210, image: `${IMG}/crepes.jpg` },
    { id: "club-sandwich", category: "food", name: "Halfmoon Club", description: "Turkey, cheddar, lettuce and tomato on toasted wheat.", price: 260, image: `${IMG}/club-sandwich.jpg` },
    { id: "sourdough", category: "food", name: "Sourdough Loaf", description: "Naturally leavened, baked fresh every morning. To take home.", price: 280, image: `${IMG}/sourdough.jpg` },
  ],

  // ── Featured products (reference product ids above) ─────────────────────
  // Don't call these "Best Sellers" unless the café confirms it.
  featured: {
    eyebrow: "A Few Favorites",
    title: "Coffee worth coming back for.",
    items: [
      { productId: "honey-oat-latte", note: "Our quiet house favorite — gentle, warm and lightly sweet." },
      { productId: "iced-spanish-latte", note: "Creamy, cold and just sweet enough for a long afternoon." },
      { productId: "croissant", note: "Three days of folding butter for thirty seconds of flaky." },
      { productId: "pour-over", note: "Ask what's on the bar today — it changes with every bag." },
    ],
  },

  // ── Gallery (scrapbook) ──────────────────────────────────────────────────
  gallery: {
    title: "Little Moments at Halfmoon",
    subtitle: "Pages from our coffee journal — the regulars, the rituals and the light at 9am.",
    note: "more on our socials ↗",
    images: [
      { src: `${IMG}/g-counter.jpg`, alt: "Coffee bar counter with pendant lights", caption: "the bar, before the rush" },
      { src: `${IMG}/g-cheers.jpg`, alt: "Two hands holding lattes with latte art", caption: "cheers to tuesdays ☕" },
      { src: `${IMG}/g-window-seat.jpg`, alt: "Window table with a French press and plants", caption: "best seat in the house" },
      { src: `${IMG}/g-milk-pour.jpg`, alt: "Barista pouring milk into a glass", caption: "steady hands" },
      { src: `${IMG}/g-greenhouse.jpg`, alt: "Plant-filled café dining room", caption: "our little greenhouse" },
      { src: `${IMG}/g-portafilter.jpg`, alt: "Portafilters with ground coffee beside a latte", caption: "dialing in, 7:02am" },
      { src: `${IMG}/g-sign.jpg`, alt: "Neon café sign above the counter", caption: "lights on" },
      { src: `${IMG}/g-cups-circle.jpg`, alt: "Overhead view of coffee cups arranged in a circle", caption: "the whole lineup" },
      { src: `${IMG}/g-bar.jpg`, alt: "Busy café with chalkboard menus", caption: "saturday crowd" },
      { src: `${IMG}/g-grinder.jpg`, alt: "Coffee grinder and bag of beans on a counter", caption: "fresh bag day!" },
    ],
  },

  // ── Visit Us ─────────────────────────────────────────────────────────────
  // ⚠️ Replace with the café's VERIFIED details. Leave a field "" to hide it.
  visit: {
    eyebrow: "Visit Us",
    title: "Come say hello.",
    description: "Pull up a chair, stay for a second cup. Walk-ins always welcome.",
    address: {
      line1: "128 Sample Street, Poblacion",
      line2: "Mati City, Davao Oriental 8200",
    },
    hours: [
      { days: "Monday – Friday", time: "7:00 AM – 7:00 PM" },
      { days: "Saturday", time: "8:00 AM – 8:00 PM" },
      { days: "Sunday", time: "8:00 AM – 4:00 PM" },
    ],
    phone: { display: "0900 000 0000", tel: "+639000000000" }, // SAMPLE number
    email: "hello@halfmooncoffee.example", // SAMPLE — "" to hide
    facebook: { label: "Halfmoon Coffee Co.", url: "https://www.facebook.com/" },
    instagram: { label: "@halfmoon.sample", url: "https://www.instagram.com/" },
    // Google Maps → Share → Embed a map → copy the src="" URL
    mapEmbedUrl: "https://maps.google.com/maps?q=Mati%20City%2C%20Davao%20Oriental&z=14&output=embed", // SAMPLE — city-level location
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Mati%20City%2C%20Davao%20Oriental", // SAMPLE
  },

  // ── Footer ───────────────────────────────────────────────────────────────
  footer: {
    blurb: "Specialty coffee, morning bakes and slow conversations.",
  },

  // ── Credits (the web developer behind this demo) ─────────────────────────
  credits: {
    developer: "Camill B.",
    label: "Demo website developed by",
    url: "", // optional: portfolio or contact link
    photoCredit: "Sample photography via Unsplash.",
  },
};

export default cafeConfig;

/* Helpers ------------------------------------------------------------------ */

export function formatPrice(value) {
  const { code, locale } = cafeConfig.currency;
  const whole = Number.isInteger(value);
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: code,
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(value);
}

export function getProduct(id) {
  return cafeConfig.products.find((p) => p.id === id);
}

export const fullName = [cafeConfig.name, cafeConfig.nameSuffix].filter(Boolean).join(" ");
