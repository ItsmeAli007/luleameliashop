/* Amelia Flowers — product catalog (static, client-side) */
const PRODUCTS = [
  {
    id: "red-roses",
    slug: { en: "red-roses", sq: "trendafila-te-kuq", it: "rose-rosse" },
    img: "assets/photo-red-roses.jpg",
    cat: "roses",
    price: 5000,
    name: { en: "Bouquet of 20 Red Roses", sq: "Buqetë me 20 Trëndafila të Kuq", it: "Bouquet di 20 Rose Rosse" },
    desc: {
      en: "Twenty long-stem roses, hand-tied with eucalyptus and kraft wrap.",
      sq: "Njëzet trëndafila kërcell të gjatë, lidhur me dorë me eukalipt.",
      it: "Venti rose a stelo lungo, legate a mano con eucalipto e carta kraft."
    },
    tag: { en: "Bestseller", sq: "Më i shituri", it: "Più venduto" }
  },
  {
    id: "eternal-dome",
    slug: { en: "eternal-roses-dome", sq: "trendafila-te-perjetshem-ne-kupole", it: "rose-eterne-in-cupola" },
    img: "assets/photo-dome-black.jpg",
    cat: "gifts",
    price: 5000,
    name: { en: "Eternal Roses in a Glass Dome", sq: "Trëndafila të Përjetshëm në Kupolë Qelqi", it: "Rose Eterne in Cupola di Vetro" },
    desc: {
      en: "Three preserved roses under glass on a crystal base, with a butterfly, fern and moss — they keep for years, with no water.",
      sq: "Tre trëndafila të ruajtur nën qelq, mbi bazë kristali, me flutur, fier dhe myshk — zgjasin me vite, pa ujë.",
      it: "Tre rose stabilizzate sotto vetro su base di cristallo, con farfalla, felce e muschio — durano anni, senza acqua."
    },
    variants: [
      { id: "black", img: "assets/photo-dome-black.jpg", name: { en: "Black", sq: "E zezë", it: "Nera" } },
      { id: "blue", img: "assets/photo-dome-blue.jpg", name: { en: "Blue", sq: "Blu", it: "Blu" } }
    ],
    tag: { en: "Lasts for years", sq: "Zgjat me vite", it: "Dura anni" }
  },
  {
    id: "rose-box",
    slug: { en: "roses-in-a-box", sq: "trendafila-ne-kuti", it: "rose-in-scatola" },
    img: "assets/photo-rose-box.jpg",
    cat: "gifts",
    price: 4500,
    name: { en: "Rose Arrangement", sq: "Kompozim me Trëndafila", it: "Composizione di Rose" },
    desc: {
      en: "Roses set one by one into our signature keepsake box — a gift that arrives ready to display.",
      sq: "Trëndafila të renditur një nga një me dorë në kutinë tonë të firmosur — një dhuratë gati për t'u ekspozuar.",
      it: "Rose disposte a una a una nella nostra scatola esclusiva — un regalo pronto da esporre."
    },
    pick: "size",
    defaultVariant: "m",
    variants: [
      { id: "s", price: 4500, name: { en: "S", sq: "S", it: "S" }, full: { en: "Small", sq: "E vogël", it: "Piccola" } },
      { id: "m", price: 7000, name: { en: "M", sq: "M", it: "M" }, full: { en: "Medium", sq: "Mesatare", it: "Media" } },
      { id: "l", price: 14000, name: { en: "L", sq: "L", it: "L" }, full: { en: "Large", sq: "E madhe", it: "Grande" } }
    ],
    tag: { en: "Gift", sq: "Dhuratë", it: "Regalo" }
  },
  {
    id: "seasonal-garden",
    slug: { en: "seasonal-garden-bouquet", sq: "buqete-sezonale", it: "bouquet-di-stagione" },
    img: "assets/photo-seasonal-bouquet.jpg",
    cat: "seasonal",
    price: 4500,
    name: { en: "Seasonal Garden Bouquet", sq: "Buqetë Sezonale Kopshti", it: "Bouquet di Stagione" },
    desc: {
      en: "Whatever is freshest at the morning market — a different mix every week.",
      sq: "Çfarë është më e freskët në treg — një kombinim i ndryshëm çdo javë.",
      it: "Ciò che è più fresco al mercato del mattino — una composizione diversa ogni settimana."
    },
    tag: { en: "New", sq: "E re", it: "Novità" }
  },
  {
    id: "wedding-bouquet",
    slug: { en: "bridal-bouquet", sq: "buqete-nuserie", it: "bouquet-da-sposa" },
    img: "assets/photo-wedding-bouquet.jpg",
    cat: "weddings",
    price: 9500,
    name: { en: "Bridal Wedding Bouquet", sq: "Buqetë Nusërie", it: "Bouquet da Sposa" },
    desc: {
      en: "A romantic, full bridal bouquet built to order — consultation included.",
      sq: "Buqetë romantike nusërie e përgatitur sipas porosisë — konsultë e përfshirë.",
      it: "Un bouquet da sposa romantico e ricco, realizzato su misura — consulenza inclusa."
    },
    tag: { en: "Made to order", sq: "Me porosi", it: "Su ordinazione" }
  },
  {
    id: "orchid-elegance",
    slug: { en: "potted-orchid", sq: "orkide-ne-vazo", it: "orchidea-in-vaso" },
    img: "assets/photo-orchid.jpg",
    cat: "plants",
    price: 3500,
    name: { en: "Elegant Potted Orchid", sq: "Orkide Elegante në Vazo", it: "Orchidea Elegante in Vaso" },
    desc: {
      en: "A long-blooming phalaenopsis orchid in a ceramic pot — low maintenance luxury.",
      sq: "Orkide phalaenopsis me lulëzim të gjatë, në vazo qeramike.",
      it: "Un’orchidea phalaenopsis dalla lunga fioritura, in vaso di ceramica — lusso senza pensieri."
    },
    note: {
      en: "The vase may not be the one in the photograph, but it will be a similar one in the same ceramic.",
      sq: "Vazoja mund të mos jetë e njëjta me atë në fotografi, por do të jetë e ngjashme dhe prej së njëjtës qeramikë.",
      it: "Il vaso potrebbe non essere quello della fotografia, ma sarà simile e nella stessa ceramica."
    },
    tag: null
  },
  {
    id: "birthday-burst",
    slug: { en: "birthday-bouquet", sq: "buqete-ditelindjeje", it: "bouquet-di-compleanno" },
    img: "assets/photo-birthday.jpg",
    cat: "seasonal",
    price: 3500,
    name: { en: "Birthday Colour Burst", sq: "Buqetë Ditëlindjeje", it: "Bouquet di Compleanno" },
    desc: {
      en: "A bright, playful mix built to make someone's day — with a card, on us.",
      sq: "Një kombinim i gjallë lulesh për ditëlindjen e dikujt — me kartolinë falas.",
      it: "Un mix vivace e allegro per rendere speciale la giornata di qualcuno — biglietto incluso."
    },
    pick: "size",
    defaultVariant: "m",
    variants: [
      { id: "s", price: 3500, name: { en: "S", sq: "S", it: "S" }, full: { en: "Small", sq: "E vogël", it: "Piccolo" } },
      { id: "m", price: 6000, name: { en: "M", sq: "M", it: "M" }, full: { en: "Medium", sq: "Mesatare", it: "Medio" } },
      { id: "l", price: 8500, name: { en: "L", sq: "L", it: "L" }, full: { en: "Large", sq: "E madhe", it: "Grande" } }
    ],
    caption: {
      en: "The photo is for illustration only. The flowers change with the season and with what we have available.",
      sq: "Fotoja është vetëm ilustruese. Lulet ndryshojnë sipas stinës dhe asaj që kemi në dispozicion.",
      it: "La foto è solo illustrativa. I fiori cambiano in base alla stagione e a ciò che abbiamo a disposizione."
    },
    tag: null
  }
];

const CATEGORIES = [
  { key: "all", en: "All", sq: "Të gjitha", it: "Tutti" },
  { key: "roses", en: "Roses", sq: "Trëndafila", it: "Rose" },
  { key: "seasonal", en: "Seasonal", sq: "Sezonale", it: "Di stagione" },
  { key: "gifts", en: "Gifts", sq: "Dhurata", it: "Regali" },
  { key: "weddings", en: "Weddings", sq: "Dasma", it: "Matrimoni" },
  { key: "plants", en: "Plants", sq: "Bimë", it: "Piante" }
];

function formatLek(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " L";
}

/* "≈ €67 · £56 · $72" for a lek amount, from the fixed rates in
   js/config.js (lek per unit). Whole units: it is a guide, not a charge.
   Empty when no rates are set, so callers can hide the line. */
const FX_SYMBOL = { EUR: "€", GBP: "£", USD: "$" };
function formatForeign(lek) {
  const rates = (typeof SHOP !== "undefined" && SHOP.rates) || {};
  const parts = Object.keys(rates)
    .filter(code => rates[code] > 0)
    .map(code => (FX_SYMBOL[code] || code + " ") + Math.round(lek / rates[code]).toLocaleString("en"));
  return parts.length ? "≈ " + parts.join(" · ") : "";
}

/* Writes that line into an element placed right after `anchor`, creating
   it on first use. The cart drawer and checkout markup live in every page
   template, so adding the element here keeps them untouched. */
function showForeign(anchor, lek, cls) {
  if (!anchor) return;
  let el = anchor.nextElementSibling;
  if (!el || !el.classList.contains("fx-line")) {
    el = document.createElement("div");
    el.className = "fx-line" + (cls ? " " + cls : "");
    anchor.insertAdjacentElement("afterend", el);
  }
  const text = formatForeign(lek);
  el.textContent = text;
  el.hidden = !text;
  return el;
}

const PRODUCT_DIR = { sq: "lule", en: "flowers", it: "fiori" };

function getProduct(id) {
  return PRODUCTS.find(p => p.id === id) || (id === CUSTOM_BOUQUET.id ? CUSTOM_BOUQUET : undefined);
}

/* ---------------- build your own bouquet ----------------
   The flowers a customer can pick one stem at a time on the homepage, and
   what each stem costs. `color` is what the drawing paints the flower with;
   `shape` picks which drawing (see js/bouquet-builder.js). */
const STEMS = [
  { id: "rose-red", shape: "rose", color: "#b3122e", price: 250,
    name: { sq: ["Trëndafil i kuq", "Trëndafila të kuq"], en: ["Red rose", "Red roses"], it: ["Rosa rossa", "Rose rosse"] } },
  { id: "rose-blue", shape: "rose", color: "#2d5bb0", price: 350,
    name: { sq: ["Trëndafil blu", "Trëndafila blu"], en: ["Blue rose", "Blue roses"], it: ["Rosa blu", "Rose blu"] } },
  { id: "rose-white", shape: "rose", color: "#f3ede6", price: 250,
    name: { sq: ["Trëndafil i bardhë", "Trëndafila të bardhë"], en: ["White rose", "White roses"], it: ["Rosa bianca", "Rose bianche"] } },
  { id: "chrysanthemum", shape: "mum", color: "#c977a8", price: 250,
    name: { sq: ["Krizantemë", "Krizantema"], en: ["Chrysanthemum", "Chrysanthemums"], it: ["Crisantemo", "Crisantemi"] } },
  { id: "tulip", shape: "tulip", color: "#e9577a", price: 300,
    name: { sq: ["Tulipan", "Tulipanë"], en: ["Tulip", "Tulips"], it: ["Tulipano", "Tulipani"] } },
  { id: "sunflower", shape: "sunflower", color: "#f2b81c", price: 300,
    name: { sq: ["Lule dielli", "Lule dielli"], en: ["Sunflower", "Sunflowers"], it: ["Girasole", "Girasoli"] } }
];

/* A bouquet is at most this many stems — past it the florist would rather
   talk it through on WhatsApp. */
const BOUQUET_MAX_STEMS = 50;

/* A built bouquet goes into the cart as one line of this pseudo-product. Its
   mix rides in the line's `variant` as a key like "rose-red:3|tulip:2", so
   two identical bouquets stack into one line and every place that already
   reads lines by product + variant (cart, checkout, WhatsApp) keeps working.
   It is not in PRODUCTS, so it never gets a card, a page or a sitemap entry. */
const CUSTOM_BOUQUET = {
  id: "custom-bouquet",
  img: "assets/custom-bouquet.svg",
  price: 0,
  name: { sq: "Buqeta juaj", en: "Your own bouquet", it: "Il tuo bouquet" }
};

/* {"rose-red":3,"tulip":2} -> "rose-red:3|tulip:2", always in STEMS order. */
function mixKey(mix) {
  return STEMS.filter(s => mix[s.id] > 0).map(s => s.id + ":" + mix[s.id]).join("|");
}

/* The reverse, trusting nothing: the key comes back out of localStorage, so
   unknown flowers are dropped and counts are whole numbers within the cap. */
function mixFromKey(key) {
  const mix = {};
  let total = 0;
  String(key || "").split("|").forEach(part => {
    const [id, n] = part.split(":");
    const count = Math.floor(Number(n));
    if (!STEMS.some(s => s.id === id) || !(count > 0)) return;
    const room = BOUQUET_MAX_STEMS - total;
    if (room <= 0) return;
    mix[id] = Math.min(count, room);
    total += mix[id];
  });
  return mix;
}

function mixPrice(mix) {
  return STEMS.reduce((sum, s) => sum + (mix[s.id] || 0) * s.price, 0);
}

function mixCount(mix) {
  return STEMS.reduce((sum, s) => sum + (mix[s.id] || 0), 0);
}

/* "3 Trëndafila të kuq, 1 Tulipan" */
function mixLabel(mix, lang) {
  return STEMS.filter(s => mix[s.id] > 0)
    .map(s => mix[s.id] + " " + s.name[lang][mix[s.id] === 1 ? 0 : 1])
    .join(", ");
}

/* What one of this line costs. Every bouquet has a fixed price except the
   one the customer built, which costs what its stems cost. */
function linePrice(p, item) {
  if (p && p.id === CUSTOM_BOUQUET.id) return mixPrice(mixFromKey(item && item.variant));
  const v = getVariant(p, item && item.variant);
  if (v && typeof v.price === "number") return v.price;
  return p ? p.price : 0;
}

/* Lowest and highest price across a product's options — the same number
   twice for anything sold at one price. */
function priceRange(p) {
  const prices = (p.variants || []).map(v => v.price).filter(n => typeof n === "number");
  if (!prices.length) return { min: p.price, max: p.price };
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

/* Sold in options that cost different amounts (the sizes), so a card can
   only quote a "from" price and the customer chooses on the page. */
function hasPriceChoice(p) {
  const r = priceRange(p);
  return r.min !== r.max;
}

/* Some products are sold in more than one colour and keep them in
   `variants` — one card in the grid, one page, a choice on the page. A cart
   line is then a product plus which colour, so everything a customer reads
   — the cart row, the checkout summary, the WhatsApp order — is asked for by
   line rather than by product. An unknown or missing colour falls back to
   the first, which is the one the photograph on the card shows. */
function getVariant(p, variantId) {
  if (!p || !p.variants || !p.variants.length) return null;
  return p.variants.find(v => v.id === variantId) || defaultVariant(p);
}

/* The option a page opens on, and the one an unknown or missing choice
   falls back to: `defaultVariant` where the product names one (the
   birthday bouquet opens on M), otherwise the first. */
function defaultVariant(p) {
  if (!p || !p.variants || !p.variants.length) return null;
  return p.variants.find(v => v.id === p.defaultVariant) || p.variants[0];
}

function lineName(p, item, lang) {
  if (p.id === CUSTOM_BOUQUET.id) {
    const label = mixLabel(mixFromKey(item && item.variant), lang);
    return label ? p.name[lang] + " (" + label + ")" : p.name[lang];
  }
  const v = getVariant(p, item && item.variant);
  return v ? p.name[lang] + " (" + v.name[lang] + ")" : p.name[lang];
}

function lineImg(p, item) {
  const v = getVariant(p, item && item.variant);
  return v && v.img ? v.img : p.img;
}

/* Two lines are the same line only if they are the same colour of the same
   product — otherwise the blue dome would increment the black one. */
function sameLine(item, id, variant) {
  return item.id === id && (item.variant || null) === (variant || null);
}

/* The path this bouquet lives at in a given language, ready to use as an
   href. Albanian sits at the root; the others under their language folder. */
function productPath(p, lang) {
  const prefix = lang === "sq" ? "" : "/" + lang;
  return prefix + "/" + PRODUCT_DIR[lang] + "/" + p.slug[lang] + "/";
}

/* Which bouquet a URL is asking for. Reads the slug out of the path, and
   still answers to the old ?id= links that are already out there in
   WhatsApp threads and on Instagram. */
function productFromLocation() {
  const m = location.pathname.match(/\/(?:lule|flowers|fiori)\/([^/]+)\/?$/);
  if (m) {
    const slug = decodeURIComponent(m[1]);
    const hit = PRODUCTS.find(p => Object.keys(p.slug).some(l => p.slug[l] === slug));
    if (hit) return hit;
  }
  const id = new URLSearchParams(location.search).get("id");
  return PRODUCTS.find(p => p.id === id);
}
