const WHATSAPP_NUMBER = "919999999999";

const CHAT_API_BASE = localStorage.getItem("ecoServeApiBase") || "http://localhost:4000/api";
const SEARCH_SESSION_ID = sessionStorage.getItem("ecoServeSearchSession") || (crypto.randomUUID?.() || "00000000-0000-4000-8000-000000000000");
sessionStorage.setItem("ecoServeSearchSession", SEARCH_SESSION_ID);

const categories = [
  ["Water Cups", "Paper cups for water service", "assets/category-water-cups.png", "water"],
  ["Coffee Cups", "Hot cups for coffee and tea", "assets/category-coffee-cups.png", "coffee"],
  ["Cold Drink & Mocktail Cups", "Cups for chilled drinks and mocktails", "assets/category-mocktail-cups.png", "mocktail"],
  ["Paper Plates", "Round, square and compartment plates", "assets/paper-plates-category.png"],
  ["Banana Leaf Plates", "Natural leaf-style plates for meals", "assets/category-banana-leaf-plates.png", "Banana Leaf Plates"],
  ["Wooden Forks", "Sturdy forks for snacks and meals", "assets/wooden-fork-category.png", "Wooden Forks"],
  ["Golgappa Cups", "Small cups for pani puri service", "assets/golgappa-cup-packet.png", "Golgappa Cups"],
  ["Chat Plates", "Snack plates for chat counters", "assets/chat-plate-packet.png", "Chat Plates"],
  ["Chowmein Plates", "Deep plates for noodles and snacks", "assets/chowmein-plate-packet.png", "Chowmein Plates"],
  ["Toothpicks", "Counter essentials for food service", "assets/toothpick.png", "Toothpicks"],
  ["Roll Paper", "Paper rolls for quick food service", "assets/roll-paper.png", "Roll Paper"],
  ["Sugarcane Pulp Plates", "Compostable bagasse plates", "assets/plates.jpeg"],
  ["Wooden Spoons", "Natural wooden spoons for service", "assets/category-wooden-spoons.png", "Wooden Spoons"],
  ["Napkins & Tissue", "Soft tissues for every setting", "assets/napkins.jpeg"],
  ["Food Containers", "Leak-resistant takeaway packs", "assets/container.jpeg"],
  ["Bowls & Trays", "Serving bowls and catering trays", "assets/bowls-and-trays-category.png"],
  ["Catering Essentials", "Complete event supply kits", "assets/catering-essentials-category.png"],
  ["Party Supplies", "Decor, balloons and tableware", "assets/party-decor-collection.jpeg"],
  ["Bulk Wholesale Orders", "Best prices for large quantities", "assets/container.jpeg"]
];

const products = [
  { sku: "ES-CUP-250", name: "Coffee Paper Cups 250ml Pack of 100", category: "Cups", image: "assets/product-coffee-cups-packet.png", mrp: 249, price: 179, rating: 4.8, stock: 320, reorderLevel: 50, tags: "coffee cofee tea hot paper cups" },
  { sku: "ES-WTR-100", name: "Water Paper Cups Pack of 100", category: "Cups", image: "assets/product-water-cups-packet.png", mrp: 219, price: 149, rating: 4.6, stock: 260, reorderLevel: 45, tags: "water paper cup cups beverage" },
  { sku: "ES-PLT-10", name: "Heavy Duty Paper Plates 10 inch Pack of 50", category: "Plates", image: "assets/heavy-duty-paper-plates-packet.png", mrp: 329, price: 239, rating: 4.7, stock: 190, reorderLevel: 40 },
  { sku: "ES-SGP-10", name: "Sugarcane Pulp Plates 10 inch Pack of 50", category: "Plates", image: "assets/sugarcane-pulp-plates-packet.png", mrp: 349, price: 259, rating: 4.8, stock: 175, reorderLevel: 35 },
  { sku: "ES-BLP-50", name: "Banana Leaf Plates Pack of 50", category: "Plates", image: "assets/product-banana-leaf-plates-packet.png", mrp: 379, price: 279, rating: 4.8, stock: 160, reorderLevel: 35, tags: "banana leaf plate plates thali festive meals natural" },
  { sku: "ES-WSP-100", name: "Wooden Spoons Premium Pack of 100", category: "Cutlery", image: "assets/wooden-spoons-packet.png", mrp: 199, price: 129, rating: 4.9, stock: 410, reorderLevel: 70 },
  { sku: "ES-WFK-100", name: "Wooden Forks Premium Pack of 100", category: "Cutlery", image: "assets/wooden-forks-packet.png", mrp: 219, price: 145, rating: 4.8, stock: 300, reorderLevel: 60, tags: "fork forks wooden cutlery" },
  { sku: "ES-GGC-50", name: "Golgappa Cups Pack of 50", category: "Cups", image: "assets/golgappa-cup-packet.png", mrp: 199, price: 139, rating: 4.6, stock: 260, reorderLevel: 55, tags: "pani puri puchka golgappa cup cups" },
  { sku: "ES-CHT-50", name: "Chat Plates Pack of 50", category: "Plates", image: "assets/chat-plate-packet.png", mrp: 249, price: 169, rating: 4.7, stock: 220, reorderLevel: 45, tags: "chat chaat plate plates snacks" },
  { sku: "ES-CHW-50", name: "Chowmein Plates Pack of 50", category: "Plates", image: "assets/chowmein-plate-packet.png", mrp: 299, price: 219, rating: 4.6, stock: 180, reorderLevel: 35, tags: "chowmein chow mein noodles plate plates" },
  { sku: "ES-TPK-100", name: "Wooden Toothpicks Pack of 100", category: "Cutlery", image: "assets/toothpick.png", mrp: 149, price: 99, rating: 4.5, stock: 420, reorderLevel: 80, tags: "toothpick toothpicks counter essentials" },
  { sku: "ES-MKS-50", name: "Cold Drink & Mocktail Cups Pack of 50", category: "Cups", image: "assets/product-mocktail-cups-packet.png", mrp: 299, price: 219, rating: 4.7, stock: 210, reorderLevel: 40, tags: "mocktail mocktails cold drink drinks juice shakes cups" },
  { sku: "ES-RLP-50", name: "Food Roll Paper Pack", category: "Bulk", image: "assets/roll-paper.png", mrp: 249, price: 179, rating: 4.6, stock: 160, reorderLevel: 35, tags: "roll paper paper roll food wrapping" },

  { sku: "ES-NPK-200", name: "Soft Tissue Napkins Pack of 200", category: "Bulk", image: "assets/soft-napkins-packet.png", mrp: 189, price: 125, rating: 4.6, stock: 375, reorderLevel: 60 },
  { sku: "ES-CON-750", name: "Food Containers 750ml Pack of 50", category: "Bulk", image: "assets/food-container-packet.png", mrp: 399, price: 289, rating: 4.8, stock: 150, reorderLevel: 35 },
  { sku: "ES-BWL-500", name: "Disposable Bowls 500ml Pack of 50", category: "Plates", image: "assets/serving-bowls-packet.png", mrp: 259, price: 189, rating: 4.5, stock: 230, reorderLevel: 40 },
  { sku: "ES-CAT-KIT", name: "Catering Essentials Combo Kit 300 pcs", category: "Bulk", image: "assets/catering-essential-combo-kit.png", mrp: 1199, price: 849, rating: 4.9, stock: 85, reorderLevel: 20 },
  { sku: "ES-PTY-DEC", name: "Party Decoration Tableware Kit", category: "Bulk", image: "assets/party-decor-collection.jpeg", mrp: 699, price: 499, rating: 4.5, stock: 120, reorderLevel: 25 }
];

const productIntelligence = {
  "ES-CUP-250": { material:"paper", capacity:250, popularity:98, sales:920, bestSeller:true, newArrival:false, eco:true, uses:["coffee","tea","chai","hot drink","office"] },
  "ES-WTR-100": { material:"paper", popularity:94, sales:870, bestSeller:true, eco:true, uses:["water","drink","glass","party"] },
  "ES-PLT-10": { material:"paper", size:"10 inch", popularity:91, sales:790, bestSeller:true, eco:true, uses:["dish","serving plate","food plate","meal","party"] },
  "ES-SGP-10": { material:"sugarcane", size:"10 inch", popularity:89, sales:680, eco:true, uses:["biodegradable","compostable","bagasse","meal","catering"] },
  "ES-BLP-50": { material:"banana-leaf", popularity:86, sales:610, eco:true, uses:["traditional","thali","wedding","festival","meal"] },
  "ES-WSP-100": { material:"wooden", popularity:93, sales:840, bestSeller:true, eco:true, uses:["spoon","cutlery","dessert","meal"] },
  "ES-WFK-100": { material:"wooden", popularity:84, sales:590, eco:true, uses:["fork","cutlery","snack","meal"] },
  "ES-GGC-50": { popularity:78, sales:430, eco:true, uses:["golgappa","pani puri","street food","snack"] },
  "ES-CHT-50": { popularity:81, sales:510, eco:true, uses:["chaat","snack","street food"] },
  "ES-CHW-50": { popularity:76, sales:410, eco:true, uses:["noodle","chowmein","snack"] },
  "ES-TPK-100": { material:"wooden", popularity:70, sales:360, eco:true, uses:["toothpick","restaurant","counter"] },
  "ES-MKS-50": { popularity:88, sales:640, newArrival:true, eco:true, uses:["juice","glass","cold drink","mocktail","summer"] },
  "ES-RLP-50": { material:"paper", popularity:68, sales:310, eco:true, uses:["food wrap","restaurant","counter"] },
  "ES-NPK-200": { material:"paper", popularity:96, sales:900, bestSeller:true, eco:true, uses:["napkin","tissue","table","party"] },
  "ES-CON-750": { capacity:750, popularity:90, sales:720, bestSeller:true, eco:true, uses:["container","box","food box","takeaway","meal"] },
  "ES-BWL-500": { capacity:500, popularity:82, sales:540, eco:true, uses:["bowl","ice cream","soup","serving"] },
  "ES-CAT-KIT": { popularity:87, sales:620, bestSeller:true, eco:true, uses:["party items","party essentials","catering","bundle","wedding","office party"] },
  "ES-PTY-DEC": { popularity:85, sales:580, newArrival:true, uses:["party items","party essentials","birthday","festival","decoration"] }
};

const searchSynonyms = {
  chai:"tea coffee cup", tea:"coffee cup", glass:"cup", glasses:"cup", glas:"cup", juice:"cold drink mocktail cup", dish:"plate", meal:"plate", serving:"plate", box:"container", dabba:"container", tissue:"napkin", tissues:"napkin", chamach:"spoon", katori:"bowl", platein:"plate", party:"party essentials catering kit", biodegradable:"compostable sugarcane banana leaf", eco:"compostable paper wooden sugarcane banana leaf", कप:"cup", गिलास:"cup", प्लेट:"plate", कटोरी:"bowl", चम्मच:"spoon", टिश्यू:"napkin", पार्टी:"party essentials"
};

const state = {
  cart: new Map(),
  wishlist: new Set(),
  saved: new Set(),
  compare: new Set(),
  filter: "all",
  query: "",
  maxPrice: Infinity,
  minRating: 0,
  inStockOnly: false,
  wishlistOnly: false,
  material: "all",
  capacity: "all",
  ecoOnly: false,
  bestSellerOnly: false,
  sort: "recommended",
  coupon: null
};

function loadStore() {
  try {
    const saved = JSON.parse(localStorage.getItem("ecoServeStore") || "{}");
    state.cart = new Map((saved.cart || []).filter(([sku]) => products.some(product => product.sku === sku)));
    state.wishlist = new Set((saved.wishlist || []).filter(sku => products.some(product => product.sku === sku)));
    state.saved = new Set((saved.saved || []).filter(sku => products.some(product => product.sku === sku)));
    state.recentlyViewed = (saved.recentlyViewed || []).filter(sku => products.some(product => product.sku === sku)).slice(0, 12);
    state.searchHistory = (saved.searchHistory || []).slice(0, 20);
    state.analytics = saved.analytics || { searches:{}, noResults:{}, clicks:{}, cartAdds:{} };
    document.documentElement.dataset.theme = saved.theme === "dark" ? "dark" : "light";
  } catch (error) { console.warn("Could not restore Eco Serve store", error); }
}

function saveStore() {
  localStorage.setItem("ecoServeStore", JSON.stringify({ cart: [...state.cart], wishlist: [...state.wishlist], saved: [...state.saved], theme: document.documentElement.dataset.theme, cartSnapshot: [...state.cart].map(([sku, quantity]) => ({ ...productBySku(sku), quantity })), recentlyViewed:state.recentlyViewed||[], searchHistory:state.searchHistory||[], analytics:state.analytics||{} }));
}

const productKindOrder = ["Cups", "Plates", "Cutlery", "Bulk"];

const fallbackImages = {
  "Water Cups": "https://placehold.co/520x420/e8f7ec/138a36?text=Water+Cups",
  "Coffee Cups": "https://placehold.co/520x420/e8f7ec/138a36?text=Coffee+Cups",
  "Cold Drink & Mocktail Cups": "https://placehold.co/520x420/e8f7ec/138a36?text=Cold+Drink+and+Mocktail+Cups",
  "Paper Plates": "https://placehold.co/520x420/e8f7ec/138a36?text=Paper+Plates",
  "Banana Leaf Plates": "https://placehold.co/520x420/e8f7ec/138a36?text=Banana+Leaf+Plates",
  "Wooden Forks": "https://placehold.co/520x420/e8f7ec/138a36?text=Wooden+Forks",
  "Golgappa Cups": "https://placehold.co/520x420/e8f7ec/138a36?text=Golgappa+Cups",
  "Chat Plates": "https://placehold.co/520x420/e8f7ec/138a36?text=Chat+Plates",
  "Chowmein Plates": "https://placehold.co/520x420/e8f7ec/138a36?text=Chowmein+Plates",
  "Toothpicks": "https://placehold.co/520x420/e8f7ec/138a36?text=Toothpicks",
  "Roll Paper": "https://placehold.co/520x420/e8f7ec/138a36?text=Roll+Paper",
  "Sugarcane Pulp Plates": "https://placehold.co/520x420/e8f7ec/138a36?text=Sugarcane+Pulp+Plates",
  "Wooden Spoons": "https://placehold.co/520x420/e8f7ec/138a36?text=Wooden+Spoons",
  "Napkins & Tissue": "https://placehold.co/520x420/e8f7ec/138a36?text=Napkins+and+Tissue",
  "Food Containers": "https://placehold.co/520x420/e8f7ec/138a36?text=Food+Containers",
  "Bowls & Trays": "https://placehold.co/520x420/e8f7ec/138a36?text=Bowls+and+Trays",
  "Catering Essentials": "https://placehold.co/520x420/e8f7ec/138a36?text=Catering+Essentials",
  "Party Supplies": "https://placehold.co/520x420/e8f7ec/138a36?text=Party+Supplies",
  "Bulk Wholesale Orders": "https://placehold.co/520x420/e8f7ec/138a36?text=Bulk+Orders",
  "ES-CUP-250": "https://placehold.co/520x420/e8f7ec/138a36?text=Coffee+Cups",
  "ES-WTR-100": "https://placehold.co/520x420/e8f7ec/138a36?text=Water+Cups",
  "ES-PLT-10": "https://placehold.co/520x420/e8f7ec/138a36?text=Paper+Plates",
  "ES-SGP-10": "https://placehold.co/520x420/e8f7ec/138a36?text=Sugarcane+Pulp+Plates",
  "ES-BLP-50": "https://placehold.co/520x420/e8f7ec/138a36?text=Banana+Leaf+Plates",
  "ES-WSP-100": "https://placehold.co/520x420/e8f7ec/138a36?text=Wooden+Spoons",
  "ES-WFK-100": "https://placehold.co/520x420/e8f7ec/138a36?text=Wooden+Forks",
  "ES-GGC-50": "https://placehold.co/520x420/e8f7ec/138a36?text=Golgappa+Cups",
  "ES-CHT-50": "https://placehold.co/520x420/e8f7ec/138a36?text=Chat+Plates",
  "ES-CHW-50": "https://placehold.co/520x420/e8f7ec/138a36?text=Chowmein+Plates",
  "ES-TPK-100": "https://placehold.co/520x420/e8f7ec/138a36?text=Toothpicks",
  "ES-MKS-50": "https://placehold.co/520x420/e8f7ec/138a36?text=Cold+Drink+and+Mocktail+Cups",
  "ES-RLP-50": "https://placehold.co/520x420/e8f7ec/138a36?text=Roll+Paper",

  "ES-NPK-200": "https://placehold.co/520x420/e8f7ec/138a36?text=Tissue+Napkins",
  "ES-CON-750": "https://placehold.co/520x420/e8f7ec/138a36?text=Food+Containers",
  "ES-BWL-500": "https://placehold.co/520x420/e8f7ec/138a36?text=Disposable+Bowls",
  "ES-CAT-KIT": "https://placehold.co/520x420/e8f7ec/138a36?text=Catering+Kit",
  "ES-PTY-DEC": "https://placehold.co/520x420/e8f7ec/138a36?text=Party+Decor"
};

const categoryGrid = document.querySelector("#categoryGrid");
const productGrid = document.querySelector("#productGrid");
const productFilterMenu = document.querySelector("#productFilterMenu");
const filterMenuToggle = document.querySelector("#filterMenuToggle");
const cartDrawer = document.querySelector("#cartDrawer");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");
const checkoutButton = document.querySelector("#checkoutButton");
const chatbotToggle = document.querySelector("#chatbotToggle");
const chatbotPanel = document.querySelector("#chatbotPanel");
const chatbotClose = document.querySelector("#chatbotClose");
const chatbotMessages = document.querySelector("#chatbotMessages");
const chatbotForm = document.querySelector("#chatbotForm");
const chatbotInput = document.querySelector("#chatbotInput");
const imageViewer = document.querySelector("#imageViewer");
const imageViewerDialog = imageViewer?.querySelector(".image-viewer-dialog");
const imageViewerBackdrop = document.querySelector("#imageViewerBackdrop");
const imageViewerClose = document.querySelector("#imageViewerClose");
const imageViewerTitle = document.querySelector("#imageViewerTitle");
const imageViewerStage = document.querySelector("#imageViewerStage");
const imageViewerImage = document.querySelector("#imageViewerImage");

const imageViewerState = {
  title: "",
  lastFocus: null,
  src: "",
  alt: ""
};

const chatbotWelcome = [
  "Hello! 👋 Welcome to Eco Serve.",
  "I'm your AI shopping assistant.",
  "I can help you find products, compare items, recommend the best options, track orders, answer questions, and guide you through checkout.",
  "What are you looking for today?"
].join("\n");

const chatSession = { eventType: "", guests: null, budget: null, preferences: [], recentMessages: [] };

const chatbotProductGroups = [
  { terms: ["cup", "cups", "water", "beverage", "coffee", "cofee", "tea", "mocktail", "cold drink", "cold drinks", "shake", "shakes"], skus: ["ES-WTR-100", "ES-CUP-250", "ES-GGC-50", "ES-MKS-50"], note: "For drinks, choose water cups, coffee cups, golgappa cups, or cold drink and mocktail cups based on serving size and menu." },
  { terms: ["plate", "plates", "paper plate", "banana leaf", "banana", "leaf", "sugarcane", "bagasse", "chaat", "chat", "chowmein", "noodles"], skus: ["ES-PLT-10", "ES-SGP-10", "ES-BLP-50", "ES-CHT-50", "ES-CHW-50"], note: "For meals and snacks, choose heavy duty paper plates, sugarcane pulp plates, banana leaf plates, chat plates, or chowmein plates based on the food being served." },
  { terms: ["golgappa", "pani puri", "puchka", "chaat", "chat", "street food", "snack"], skus: ["ES-GGC-50", "ES-CHT-50", "ES-BWL-500", "ES-NPK-200"], note: "For golgappa, pani puri, puchka, and chat counters, use golgappa cups, chat plates, bowls, and napkins for faster service." },
  { terms: ["spoon", "spoons", "fork", "forks", "cutlery", "wooden", "toothpick", "toothpicks"], skus: ["ES-WSP-100", "ES-WFK-100", "ES-TPK-100"], note: "For cutlery and counter essentials, wooden spoons, wooden forks, and toothpicks are practical food-safe options." },
  { terms: ["napkin", "napkins", "tissue", "tissues", "roll paper", "paper roll"], skus: ["ES-NPK-200", "ES-RLP-50"], note: "For table and counter service, soft tissue napkins and roll paper are simple add-ons for parties, restaurants, cafes, and office events." },
  { terms: ["container", "containers", "takeaway", "takeout", "meal prep", "delivery food"], skus: ["ES-CON-750"], note: "For takeaway meals, 750 ml food containers are suited for portion control, meal prep, and delivery packaging." },
  { terms: ["bowl", "bowls", "tray", "trays", "serving"], skus: ["ES-BWL-500"], note: "For serving, bowls and trays work well for salads, snacks, noodles, desserts, and buffet counters." },
  { terms: ["catering", "combo", "kit", "essentials", "event"], skus: ["ES-CAT-KIT"], note: "For complete event setup, the catering essentials combo kit is a convenient all-in-one option." },
  { terms: ["party", "birthday", "decor", "decoration"], skus: ["ES-PTY-DEC", "ES-CUP-250", "ES-PLT-10", "ES-NPK-200"], note: "For parties, pair eco-friendly tableware with party decor, cups, plates, napkins, and wooden cutlery." }
];

function rupees(value) {
  return `₹${value.toLocaleString("en-IN")}`;
}

function discount(product) {
  return Math.round(((product.mrp - product.price) / product.mrp) * 100);
}

function renderCategories() {
  categoryGrid.innerHTML = categories.map(([name, text, image, query]) => `
    <article class="category-card" data-category-card="${name}" data-category-query="${query || name.split(" ")[0]}">
      <button class="category-preview-button" type="button" data-preview-category="${name}" aria-label="Preview ${name} category image">
        <img src="${image}" alt="${name}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackImages[name]}';">
      </button>
      <div>
        <strong>${name}</strong>
        <span>${text}</span>
      </div>
    </article>
  `).join("");
}

function productCardTemplate(product) {
  const cartQuantity = state.cart.get(product.sku) || 0;
  return `
    <article class="product-card" data-preview-sku="${product.sku}">
      <div class="product-media">
        <button class="product-preview-button" type="button" data-preview-sku="${product.sku}" aria-label="Preview images for ${product.name}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackImages[product.sku]}';">
        </button>
        <span class="discount">${discount(product)}% OFF</span>
        <button class="wishlist ${state.wishlist.has(product.sku) ? "active" : ""}" type="button" data-wishlist="${product.sku}" aria-label="Add ${product.name} to wishlist">&#9825;</button>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <div class="meta">&#9733; ${product.rating} &bull; SKU ${product.sku} &bull; ${product.stock} in stock</div>
        <div class="price-row"><strong>${rupees(product.price)}</strong><del>${rupees(product.mrp)}</del></div>
        ${cartQuantity ? `
          <div class="product-quantity" aria-label="Change quantity for ${product.name}">
            <span>In cart</span>
            <div class="quantity-stepper">
              <button type="button" data-product-qty-change="-1" data-sku="${product.sku}" aria-label="Decrease quantity">&minus;</button>
              <input type="number" min="1" max="${product.stock}" value="${cartQuantity}" data-product-qty="${product.sku}" aria-label="Quantity for ${product.name}">
              <button type="button" data-product-qty-change="1" data-sku="${product.sku}" aria-label="Increase quantity">+</button>
            </div>
          </div>
        ` : ""}
        <div class="product-actions">
          ${cartQuantity
            ? `<span class="in-cart-label" aria-live="polite">${cartQuantity} in cart</span>`
            : `<button class="btn secondary" type="button" data-add="${product.sku}">Add to Cart</button>`}
          <button class="btn primary" type="button" data-buy="${product.sku}">Buy Now</button>
        </div>
        <label class="compare-check"><input type="checkbox" data-compare="${product.sku}" ${state.compare.has(product.sku) ? "checked" : ""}> Compare</label>
      </div>
    </article>
  `;
}

function normalizeSearch(value) {
  return value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9\u0900-\u097f\s]/g, " ").replace(/(.)\1{2,}/g, "$1").replace(/\b(spoons|cups|plates|bowls|forks|napkins|containers)\b/g, word => word.slice(0, -1)).replace(/\s+/g, " ").trim();
}

function editDistance(a, b) {
  if (!a.length) return b.length; if (!b.length) return a.length;
  const row = Array.from({length:b.length+1}, (_,i)=>i);
  for (let i=1;i<=a.length;i++) { let previous=row[0]; row[0]=i; for(let j=1;j<=b.length;j++){const temp=row[j];row[j]=Math.min(row[j]+1,row[j-1]+1,previous+(a[i-1]===b[j-1]?0:1));previous=temp;} }
  return row[b.length];
}

function expandedQuery(value) {
  const normalized = normalizeSearch(value);
  const tokens = normalized.split(" ").filter(Boolean);
  return normalizeSearch([normalized, ...tokens.map(token => searchSynonyms[token] || "")].join(" "));
}

function searchScore(product, rawQuery) {
  if (!rawQuery.trim()) return (productIntelligence[product.sku]?.popularity || 0) + product.rating * 3;
  const intelligence=productIntelligence[product.sku]||{}, query=expandedQuery(rawQuery), tokens=query.split(" ").filter(Boolean);
  const name=normalizeSearch(product.name), category=normalizeSearch(product.category), tags=normalizeSearch(`${product.tags||""} ${(intelligence.uses||[]).join(" ")} ${intelligence.material||""} ${intelligence.capacity||""}`), words=`${name} ${category} ${tags}`.split(" ");
  let relevance=0;
  tokens.forEach(token=>{if(name.includes(token))relevance+=32;if(category.includes(token))relevance+=18;if(tags.includes(token))relevance+=15;const closest=Math.min(...words.map(word=>editDistance(token,word)));if(closest<=1)relevance+=14;else if(closest===2&&token.length>4)relevance+=7;});
  if (name.includes(normalizeSearch(rawQuery))) relevance+=45;
  return relevance + (relevance ? (intelligence.popularity||0)*.08 + product.rating*2 + (product.stock>0?5:0) + (intelligence.bestSeller?4:0) : 0);
}

function rememberSearch(query, resultCount) {
  const clean=normalizeSearch(query); if(!clean)return;
  state.searchHistory=[clean,...(state.searchHistory||[]).filter(item=>item!==clean)].slice(0,20);
  state.analytics ||= {searches:{},noResults:{},clicks:{},cartAdds:{}};
  state.analytics.searches[clean]=(state.analytics.searches[clean]||0)+1;
  if(!resultCount)state.analytics.noResults[clean]=(state.analytics.noResults[clean]||0)+1;
  saveStore();
  logSearchEvent({ type:resultCount?"search":"no_result", query:clean, resultCount });
}

function logSearchEvent(event) {
  fetch(`${CHAT_API_BASE}/search/events`, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({...event,sessionId:SEARCH_SESSION_ID}), keepalive:true }).catch(()=>{});
}

function renderProducts() {
  let filtered = products.map(product => ({ product, score:searchScore(product,state.query) })).filter(({product,score}) => {
    const intelligence=productIntelligence[product.sku]||{};
    const matchesFilter = state.filter === "all" || product.category === state.filter;
    return matchesFilter && (!state.query.trim() || score>12) && product.price<=state.maxPrice && product.rating>=state.minRating && (!state.inStockOnly||product.stock>0) && (!state.wishlistOnly||state.wishlist.has(product.sku)) && (state.material==="all"||intelligence.material===state.material) && (state.capacity==="all"||String(intelligence.capacity)===state.capacity) && (!state.ecoOnly||intelligence.eco) && (!state.bestSellerOnly||intelligence.bestSeller);
  }).sort((a,b)=>b.score-a.score).map(entry=>entry.product);
  const sorters = { "price-low": (a,b) => a.price-b.price, "price-high": (a,b) => b.price-a.price, rating: (a,b) => b.rating-a.rating, discount: (a,b) => discount(b)-discount(a) };
  if (sorters[state.sort]) filtered = [...filtered].sort(sorters[state.sort]);
  const resultsCount = document.querySelector("#resultsCount");
  if (resultsCount) resultsCount.textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"}`;

  if (!filtered.length) {
    productGrid.innerHTML = `<p class="meta">No products found. Try another search or filter.</p>`;
    return;
  }

  const activeKinds = [
    ...productKindOrder,
    ...filtered.map(product => product.category).filter(category => !productKindOrder.includes(category))
  ];

  const groupedProducts = [...new Set(activeKinds)]
    .map(kind => [kind, filtered.filter(product => product.category === kind)])
    .filter(([, items]) => items.length);

  productGrid.innerHTML = groupedProducts.map(([kind, items]) => `
    <section class="product-kind-group" aria-label="${kind} products">
      <div class="product-kind-head">
        <h3>${kind}</h3>
        <span>${items.length} product${items.length === 1 ? "" : "s"}</span>
      </div>
      <div class="product-gallery">
        <button class="gallery-arrow previous" type="button" data-gallery-direction="-1" aria-label="Show previous ${kind} products">&#8249;</button>
        <div class="product-kind-row" style="--kind-count: ${items.length};" tabindex="0" aria-label="Scrollable ${kind} product gallery">
          ${items.map(productCardTemplate).join("")}
        </div>
        <button class="gallery-arrow next" type="button" data-gallery-direction="1" aria-label="Show next ${kind} products">&#8250;</button>
      </div>
    </section>
  `).join("");
  initializeProductGalleries();
}

function updateGalleryButtons(row) {
  const gallery = row.closest(".product-gallery");
  const maxScroll = Math.max(0, row.scrollWidth - row.clientWidth);
  gallery?.querySelector(".gallery-arrow.previous")?.toggleAttribute("disabled", row.scrollLeft <= 2);
  gallery?.querySelector(".gallery-arrow.next")?.toggleAttribute("disabled", row.scrollLeft >= maxScroll - 2);
}

function initializeProductGalleries() {
  document.querySelectorAll(".product-kind-row").forEach(row => {
    updateGalleryButtons(row);
    row.addEventListener("scroll", () => updateGalleryButtons(row), { passive: true });

    let startX = 0;
    let startScroll = 0;
    row.addEventListener("pointerdown", event => {
      if (event.pointerType !== "mouse" || event.target.closest("button, input, a")) return;
      startX = event.clientX;
      startScroll = row.scrollLeft;
      row.classList.add("is-dragging");
      row.setPointerCapture(event.pointerId);
    });
    row.addEventListener("pointermove", event => {
      if (!row.classList.contains("is-dragging")) return;
      row.scrollLeft = startScroll - (event.clientX - startX);
    });
    const stopDragging = () => row.classList.remove("is-dragging");
    row.addEventListener("pointerup", stopDragging);
    row.addEventListener("pointercancel", stopDragging);
  });
}

function normalizedQuantity(value, max = Number.MAX_SAFE_INTEGER) {
  const quantity = Number.parseInt(value, 10);
  return Math.min(max, Math.max(1, Number.isFinite(quantity) ? quantity : 1));
}

function addToCart(sku, quantity = 1) {
  const product = products.find(item => item.sku === sku);
  if (!product) return;
  const nextQuantity = Math.min(product.stock, (state.cart.get(sku) || 0) + normalizedQuantity(quantity, product.stock));
  state.cart.set(sku, nextQuantity);
  state.analytics ||= { searches:{}, noResults:{}, clicks:{}, cartAdds:{} };
  state.analytics.cartAdds[sku] = (state.analytics.cartAdds[sku] || 0) + 1;
  logSearchEvent({type:"cart_add",sku});
  saveStore();
  renderCart();
  renderProducts();
  renderRecommendations();
}

function setCartQuantity(sku, quantity) {
  const product = products.find(item => item.sku === sku);
  if (!product) return;
  if (Number(quantity) <= 0) state.cart.delete(sku);
  else state.cart.set(sku, normalizedQuantity(quantity, product.stock));
  saveStore();
  renderCart();
  renderProducts();
}

function renderCart() {
  const lines = [...state.cart.entries()].map(([sku, qty]) => {
    const product = products.find(item => item.sku === sku);
    return { ...product, qty };
  });

  const totalQty = lines.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = lines.reduce((sum, item) => sum + item.price * item.qty, 0);
  const couponDiscount = state.coupon === "ECO10" ? Math.min(100, Math.round(subtotal * .1)) : 0;
  const total = subtotal - couponDiscount;

  cartCount.textContent = totalQty;
  cartTotal.textContent = couponDiscount ? `${rupees(total)} (saved ${rupees(couponDiscount)})` : rupees(total);
  cartItems.innerHTML = lines.length ? lines.map(item => `
    <div class="cart-line">
      <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='${fallbackImages[item.sku]}';">
      <div>
        <strong>${item.name}</strong>
        <span>${rupees(item.price)} each</span>
        <div class="quantity-stepper cart-quantity">
          <button type="button" data-cart-qty-change="-1" data-sku="${item.sku}" aria-label="Decrease ${item.name} quantity">&minus;</button>
          <input type="number" min="1" max="${item.stock}" value="${item.qty}" data-cart-qty="${item.sku}" aria-label="Quantity for ${item.name}">
          <button type="button" data-cart-qty-change="1" data-sku="${item.sku}" aria-label="Increase ${item.name} quantity">+</button>
        </div>
        <button class="save-later" type="button" data-save-later="${item.sku}">Save for later</button>
      </div>
      <button class="icon-btn" type="button" data-remove="${item.sku}" aria-label="Remove ${item.name}">×</button>
    </div>
  `).join("") : `<p class="meta">Your cart is ready for water cups, coffee cups, plates, spoons and more.</p>`;

  const savedPanel = document.querySelector("#savedPanel");
  const savedItems = document.querySelector("#savedItems");
  const savedProducts = [...state.saved].map(productBySku).filter(Boolean);
  if (savedPanel && savedItems) {
    savedPanel.hidden = !savedProducts.length;
    savedItems.innerHTML = savedProducts.map(item => `<div class="cart-line"><img src="${item.image}" alt="${item.name}"><div><strong>${item.name}</strong><span>${rupees(item.price)}</span><button class="save-later" type="button" data-move-cart="${item.sku}">Move to cart</button></div><button class="icon-btn" type="button" data-remove-saved="${item.sku}" aria-label="Remove ${item.name}">&times;</button></div>`).join("");
  }

  if (checkoutButton) {
    checkoutButton.classList.toggle("disabled", !lines.length);
    checkoutButton.setAttribute("aria-disabled", String(!lines.length));
  }
}

function openDrawer() {
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
}

function closeDrawer() {
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
}

checkoutButton?.addEventListener("click", event => { if (!state.cart.size) { event.preventDefault(); showToast("Add at least one product before checkout."); } else saveStore(); });

function salesLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function productBySku(sku) {
  return products.find(product => product.sku === sku);
}

function unique(values) {
  return [...new Set(values)];
}

function isImageViewerOpen() {
  return imageViewer?.getAttribute("aria-hidden") === "false";
}

function imageViewerFocusableElements() {
  if (!imageViewerDialog) return [];
  return [...imageViewerDialog.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])")]
    .filter(element => !element.disabled && element.offsetParent !== null);
}

function imageViewerPayloadFromTrigger(trigger) {
  const image = trigger.matches("img") ? trigger : trigger.querySelector("img");
  if (!image) return null;

  const imageSrc = image.getAttribute("src") || image.currentSrc || image.src;
  const product = trigger.dataset.previewSku ? productBySku(trigger.dataset.previewSku) : null;
  const categoryName = trigger.dataset.previewCategory;
  const titleElement = trigger.querySelector("span, h2, h3, strong") || trigger.closest(".custom-product-card")?.querySelector("span, h2, h3, strong");
  const title = product?.name || categoryName || titleElement?.textContent.trim() || image.alt || "Product preview";

  return { title, src: imageSrc, alt: image.alt || title };
}

function renderImageViewer() {
  if (!imageViewerImage || !imageViewerTitle) return;

  const { src, alt, title } = imageViewerState;
  imageViewerTitle.textContent = title || "Product preview";
  imageViewerImage.src = src;
  imageViewerImage.alt = alt || title || "Product preview";
}

function openImageViewer(payload, opener = null) {
  if (!imageViewer || !payload?.src) return;
  imageViewerState.src = payload.src;
  imageViewerState.alt = payload.alt || payload.title || "Product preview";
  imageViewerState.title = payload.title || "Product preview";
  imageViewerState.lastFocus = opener || document.activeElement;

  renderImageViewer();
  imageViewer.setAttribute("aria-hidden", "false");
  document.body.classList.add("image-viewer-open");
  setTimeout(() => imageViewerClose?.focus(), 80);
}

function closeImageViewer() {
  if (!imageViewer) return;
  imageViewer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("image-viewer-open");
  imageViewerState.lastFocus?.focus?.();
}

function handleImageViewerKeydown(event) {
  if (!isImageViewerOpen()) return false;

  if (event.key === "Escape") {
    event.preventDefault();
    closeImageViewer();
    return true;
  }
  if (event.key === "Tab") {
    const focusable = imageViewerFocusableElements();
    if (!focusable.length) return false;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
      return true;
    }
    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
      return true;
    }
  }

  return false;
}

function enhancePreviewTriggers() {
  document.querySelectorAll(".custom-product-card, .sugarcane-media").forEach(card => {
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    const image = card.querySelector("img");
    const title = card.querySelector("span, h2, h3, strong")?.textContent.trim() || image?.alt || "product image";
    card.setAttribute("aria-label", `Preview ${title}`);
  });
}

function formatProductList(skus) {
  return unique(skus)
    .map(productBySku)
    .filter(Boolean)
    .map(product => `- ${product.name}: ${rupees(product.price)} (${product.stock} in stock)`)
    .join("\n");
}

function findChatProductGroups(message) {
  const text = message.toLowerCase()
    .replace(/coffe?e?/g, "coffee")
    .replace(/papr|papper/g, "paper")
    .replace(/plat\b/g, "plate")
    .replace(/spun|spone/g, "spoon")
    .replace(/napkin?e/g, "napkin");
  return chatbotProductGroups.filter(group => group.terms.some(term => text.includes(term)));
}

function eventRecommendation(message) {
  const text = message.toLowerCase();
  const guestMatch = text.match(/(\d+)\s*(guest|guests|people|person|persons|pax|members)?/);
  const eventWords = ["party", "birthday", "event", "catering", "wedding", "office", "restaurant", "function"];
  if (!guestMatch || !eventWords.some(word => text.includes(word))) return "";

  const guests = Number(guestMatch[1]);
  const platePacks = Math.max(1, Math.ceil(guests / 50));
  const cupPacks = Math.max(1, Math.ceil(guests / 100));
  const napkinPacks = Math.max(1, Math.ceil(guests / 200));
  const spoonPacks = Math.max(1, Math.ceil(guests / 100));

  return [
    `For around ${guests} guests, I recommend:`,
    `- ${cupPacks} pack(s) of water or coffee cups`,
    `- ${platePacks} pack(s) of paper, banana leaf, or sugarcane plates`,
    `- ${spoonPacks} pack(s) of wooden spoons/cutlery`,
    `- ${napkinPacks} pack(s) of soft napkins`,
    "Add food containers if you are serving takeaway or packed meals."
  ].join("\n");
}

function buildChatbotReply(message) {
  const text = message.toLowerCase();
  const matchedGroups = findChatProductGroups(message);
  const recommendedSkus = matchedGroups.flatMap(group => group.skus);
  const matchedIntro = matchedGroups.map(group => group.note).join("\n");
  const eventPlan = eventRecommendation(message);

  if (text.includes("compare") || text.includes("which is better") || text.includes("difference between")) {
    const comparison = unique(recommendedSkus).slice(0, 4).map(productBySku).filter(Boolean);
    return comparison.length >= 2 ? {
      text: ["Here is a verified comparison from the current Eco Serve catalogue:", "Product | Price | Rating | Stock | Best use", "--- | --- | --- | --- | ---", ...comparison.map(product => `${product.name} | ${rupees(product.price)} | ${product.rating} | ${product.stock} | ${product.category}`), "Tell me what you will serve, your guest count and budget, and I can narrow this down."].join("\n"),
      actionLabel: "Compare on page", actionUrl: "#featured"
    } : { text: "Tell me the two Eco Serve products you want to compare. I will compare only verified prices, ratings, availability and listed details.", actionLabel: "Browse products", actionUrl: "#featured" };
  }

  if (text.includes("payment") || text.includes("upi") || text.includes("card") || text.includes("cash on delivery") || text.includes("cod")) {
    return { text: "Eco Serve checkout supports UPI, credit/debit cards, net banking and Cash on Delivery. If an online payment fails, retry it or choose another method. No online order is created until payment is verified.", actionLabel: "Open cart", actionUrl: "#featured" };
  }

  if (text.includes("return") || text.includes("refund") || text.includes("replacement") || text.includes("cancel")) {
    return { text: "I couldn't verify the policy details for this specific order right now. Please contact Eco Serve support with your order number so the team can check eligibility, status and available options.", actionLabel: "Contact support", actionUrl: salesLink("Hi Eco Serve support, I need help with a return, refund, replacement, or cancellation. My order number is: ") };
  }

  if (/\b(hi|hello|hey|start)\b/.test(text)) {
    return {
      text: `${chatbotWelcome}\n\nTell me your event type, quantity, budget, and delivery location, and I will suggest suitable products.`,
      actionLabel: "Chat on WhatsApp",
      actionUrl: salesLink("Hi Eco Serve, I need help choosing eco-friendly packaging products.")
    };
  }

  if (text.includes("bulk") || text.includes("wholesale") || text.includes("quote") || text.includes("pricing") || text.includes("price")) {
    return {
      text: [
        "For bulk orders, Eco Serve can help restaurants, cafes, caterers, hotels, offices, event organizers, and retailers with better quantity planning.",
        recommendedSkus.length ? `Useful products:\n${formatProductList(recommendedSkus)}` : "Please share product names, required quantity, delivery location, and timeline for a better quote.",
        "For exact bulk pricing, connect with the Eco Serve sales team."
      ].join("\n\n"),
      actionLabel: "Get bulk quote",
      actionUrl: salesLink(`Hi Eco Serve, I need bulk order pricing. Requirement: ${message}`)
    };
  }

  if (text.includes("custom") || text.includes("logo") || text.includes("branding") || text.includes("print")) {
    return {
      text: "Customization may be possible depending on product type, order quantity, and artwork requirements. Please share the product, quantity, logo/artwork details, and timeline so the sales team can confirm options.",
      actionLabel: "Ask about customization",
      actionUrl: salesLink(`Hi Eco Serve, I want product customization. Details: ${message}`)
    };
  }

  if (text.includes("delivery") || text.includes("deliver") || text.includes("shipping") || text.includes("track")) {
    return {
      text: "Eco Serve supports quick local delivery for urgent party and catering needs. Delivery timing depends on location, product availability, and order size. Share your delivery address, required products, and quantity for confirmation.",
      actionLabel: "Confirm delivery",
      actionUrl: salesLink(`Hi Eco Serve, I need delivery information. Details: ${message}`)
    };
  }

  if (text.includes("eco") || text.includes("sustainable") || text.includes("compost") || text.includes("biodegradable") || text.includes("plastic")) {
    return {
      text: "Eco Serve products focus on responsible food packaging: paper, wooden, banana leaf-style, sugarcane pulp, and compostable options that help reduce single-use plastic waste. For the most sustainable setup, choose sugarcane pulp plates, banana leaf plates, water cups, coffee cups, wooden cutlery, napkins, and compostable containers based on your menu.",
      actionLabel: "Explore products",
      actionUrl: "#featured"
    };
  }

  if (eventPlan) {
    return {
      text: `${eventPlan}\n\nRecommended Eco Serve products:\n${formatProductList(["ES-CUP-250", "ES-PLT-10", "ES-WSP-100", "ES-NPK-200"])}`,
      actionLabel: "Send requirement",
      actionUrl: salesLink(`Hi Eco Serve, please help me place this event order: ${message}`)
    };
  }

  if (matchedGroups.length) {
    return {
      text: `${matchedIntro}\n\nRecommended products:\n${formatProductList(recommendedSkus)}\n\nWould you like help choosing quantity based on guest count or business usage?`,
      actionLabel: "View products",
      actionUrl: "#featured"
    };
  }

  if (text.includes("order") || text.includes("buy") || text.includes("checkout")) {
    return {
      text: "Add the products you need to the cart, then select Proceed to Checkout to enter your address, delivery choice and payment method securely on Eco Serve.",
      actionLabel: "View products",
      actionUrl: "#featured"
    };
  }

  return {
    text: "I can help with water cups, coffee cups, cold drink and mocktail cups, golgappa cups, chat plates, chowmein plates, food containers, paper plates, banana leaf plates, bowls, napkins, toothpicks, roll paper, carry bags, wooden cutlery, catering essentials, bulk orders, customization, and delivery. Please share your event type, quantity, budget, and sustainability preference so I can suggest the best Eco Serve products.",
    actionLabel: "Contact support",
    actionUrl: salesLink(`Hi Eco Serve, I need support. Question: ${message}`)
  };
}

function addChatMessage(sender, text, actionLabel, actionUrl) {
  if (!chatbotMessages) return;

  const message = document.createElement("div");
  message.className = `chat-message ${sender}`;

  const label = document.createElement("strong");
  label.textContent = sender === "bot" ? "Eco Serve AI" : "You";

  const bubble = document.createElement("div");
  bubble.className = "chat-bubble";
  bubble.textContent = text;

  if (actionLabel && actionUrl) {
    const action = document.createElement("a");
    action.className = "chat-action";
    action.href = actionUrl;
    action.textContent = actionLabel;
    if (actionUrl.startsWith("https://")) {
      action.target = "_blank";
      action.rel = "noopener";
    }
    bubble.appendChild(action);
  }

  message.append(label, bubble);
  chatbotMessages.appendChild(message);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function setChatbotOpen(open) {
  if (!chatbotPanel || !chatbotToggle) return;
  chatbotPanel.setAttribute("aria-hidden", open ? "false" : "true");
  chatbotToggle.setAttribute("aria-expanded", String(open));
  if (open && chatbotMessages && !chatbotMessages.children.length) {
    addChatMessage("bot", chatbotWelcome);
  }
  if (open && chatbotInput) {
    setTimeout(() => chatbotInput.focus(), 120);
  }
}

function updateChatMemory(message) {
  const text = message.toLowerCase();
  const guestMatch = text.match(/(\d+)\s*(?:guest|guests|people|persons|pax)/);
  const budgetMatch = text.match(/(?:budget|under|within|up to)\s*(?:rs\.?|inr|₹)?\s*([\d,]+)/i);
  const event = ["birthday", "wedding", "office", "party", "catering", "restaurant", "corporate", "outdoor", "indoor"].find(word => text.includes(word));
  if (guestMatch) chatSession.guests = Number(guestMatch[1]);
  if (budgetMatch) chatSession.budget = Number(budgetMatch[1].replace(/,/g, ""));
  if (event) chatSession.eventType = event;
  ["compostable", "biodegradable", "plastic-free", "paper", "wooden", "sugarcane", "banana leaf"].forEach(preference => {
    if (text.includes(preference) && !chatSession.preferences.includes(preference)) chatSession.preferences.push(preference);
  });
}

async function requestAiChat(message) {
  const response = await fetch(`${CHAT_API_BASE}/ai/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, context: chatSession })
  });
  if (!response.ok) throw new Error("AI service unavailable");
  return response.json();
}

async function handleChatPrompt(message) {
  const cleanMessage = message.trim();
  if (!cleanMessage) return;
  updateChatMemory(cleanMessage);
  addChatMessage("user", cleanMessage);
  const addRequest = /\b(add|put)\b.*\b(cart|basket)\b/i.test(cleanMessage);
  const addMatches = unique(findChatProductGroups(cleanMessage).flatMap(group => group.skus)).map(productBySku).filter(Boolean);
  if (addRequest && addMatches.length === 1) {
    addToCart(addMatches[0].sku);
    const answer = `${addMatches[0].name} has been added to your cart. You can change the quantity in the cart or proceed to Eco Serve checkout when ready.`;
    addChatMessage("bot", answer);
    chatSession.recentMessages.push({ role: "user", content: cleanMessage }, { role: "assistant", content: answer });
    return;
  }
  chatbotInput?.setAttribute("disabled", "");
  try {
    const result = await requestAiChat(cleanMessage);
    addChatMessage("bot", result.text);
    chatSession.recentMessages.push({ role: "user", content: cleanMessage }, { role: "assistant", content: result.text });
    chatSession.recentMessages = chatSession.recentMessages.slice(-8);
  } catch {
    const reply = buildChatbotReply(cleanMessage);
    addChatMessage("bot", reply.text, reply.actionLabel, reply.actionUrl);
    chatSession.recentMessages.push({ role: "user", content: cleanMessage }, { role: "assistant", content: reply.text });
    chatSession.recentMessages = chatSession.recentMessages.slice(-8);
  } finally {
    chatbotInput?.removeAttribute("disabled");
    chatbotInput?.focus();
  }
}

document.addEventListener("click", event => {
  const previewButton = event.target.closest(".category-preview-button, .product-preview-button");
  const staticPreviewImage = event.target.closest(".custom-product-card img, .sugarcane-media img");
  const previewTrigger = previewButton || staticPreviewImage?.closest(".custom-product-card, .sugarcane-media");
  const clickedControl = event.target.closest("button, a, input, textarea, select, label");
  const add = event.target.closest("[data-add]");
  const buy = event.target.closest("[data-buy]");
  const wish = event.target.closest("[data-wishlist]");
  const remove = event.target.closest("[data-remove]");
  const productQtyChange = event.target.closest("[data-product-qty-change]");
  const cartQtyChange = event.target.closest("[data-cart-qty-change]");
  const filter = event.target.closest("[data-category]");
  const categoryCard = event.target.closest("[data-category-card]");
  const galleryArrow = event.target.closest("[data-gallery-direction]");
  const saveLater = event.target.closest("[data-save-later]");
  const moveCart = event.target.closest("[data-move-cart]");
  const removeSaved = event.target.closest("[data-remove-saved]");
  const addBundle = event.target.closest("[data-add-bundle]");

  if (previewTrigger && (!clickedControl || previewButton)) {
    const payload = imageViewerPayloadFromTrigger(previewTrigger);
    if (payload) {
      const viewedSku = previewTrigger.dataset.previewSku;
      if (viewedSku) {
        state.recentlyViewed = [viewedSku, ...(state.recentlyViewed || []).filter(sku => sku !== viewedSku)].slice(0, 12);
        state.analytics ||= { searches:{}, noResults:{}, clicks:{}, cartAdds:{} };
        state.analytics.clicks[viewedSku] = (state.analytics.clicks[viewedSku] || 0) + 1;
        logSearchEvent({type:"click",sku:viewedSku,query:normalizeSearch(state.query)});
        saveStore();
        renderRecommendations();
      }
      openImageViewer(payload, previewTrigger);
      return;
    }
  }
  if (galleryArrow) {
    const row = galleryArrow.closest(".product-gallery")?.querySelector(".product-kind-row");
    if (row) row.scrollBy({ left: Number(galleryArrow.dataset.galleryDirection) * row.clientWidth * .82, behavior: "smooth" });
  }
  if (productQtyChange) {
    const sku = productQtyChange.dataset.sku;
    setCartQuantity(sku, (state.cart.get(sku) || 1) + Number(productQtyChange.dataset.productQtyChange));
  }
  if (cartQtyChange) {
    const sku = cartQtyChange.dataset.sku;
    setCartQuantity(sku, (state.cart.get(sku) || 1) + Number(cartQtyChange.dataset.cartQtyChange));
  }
  if (add) addToCart(add.dataset.add);
  if (buy) {
    if (!state.cart.has(buy.dataset.buy)) addToCart(buy.dataset.buy);
    openDrawer();
  }
  if (wish) {
    state.wishlist.has(wish.dataset.wishlist) ? state.wishlist.delete(wish.dataset.wishlist) : state.wishlist.add(wish.dataset.wishlist);
    saveStore();
    renderProducts();
  }
  if (remove) {
    state.cart.delete(remove.dataset.remove);
    saveStore();
    renderCart();
    renderProducts();
  }
  if (saveLater) { state.cart.delete(saveLater.dataset.saveLater); state.saved.add(saveLater.dataset.saveLater); saveStore(); renderCart(); renderProducts(); }
  if (moveCart) { state.saved.delete(moveCart.dataset.moveCart); addToCart(moveCart.dataset.moveCart); }
  if (removeSaved) { state.saved.delete(removeSaved.dataset.removeSaved); saveStore(); renderCart(); }
  if (addBundle) { addBundle.dataset.addBundle.split(",").forEach(sku => addToCart(sku)); showToast("Bundle added to your cart."); openDrawer(); }
  if (filter) {
    state.filter = filter.dataset.category;
    document.querySelectorAll("#filterPills button").forEach(button => button.classList.toggle("active", button === filter));
    renderProducts();
    productFilterMenu?.classList.remove("open");
    filterMenuToggle?.setAttribute("aria-expanded", "false");
  }
  if (categoryCard) {
    state.filter = "all";
    state.query = categoryCard.dataset.categoryQuery || categoryCard.dataset.categoryCard.split(" ")[0];
    document.querySelector("#siteSearch").value = state.query;
    document.querySelector("#featured").scrollIntoView({ behavior: "smooth" });
    document.querySelectorAll("#filterPills button").forEach(button => button.classList.toggle("active", button.dataset.category === "all"));
    renderProducts();
  }
});

document.addEventListener("change", event => {
  const productQuantity = event.target.closest("[data-product-qty]");
  const cartQuantity = event.target.closest("[data-cart-qty]");
  const compare = event.target.closest("[data-compare]");

  if (productQuantity) {
    setCartQuantity(productQuantity.dataset.productQty, productQuantity.value);
  }
  if (cartQuantity) {
    setCartQuantity(cartQuantity.dataset.cartQty, cartQuantity.value);
  }
  if (compare) toggleCompare(compare.dataset.compare, compare.checked);
});

filterMenuToggle?.addEventListener("click", () => {
  const isOpen = productFilterMenu.classList.toggle("open");
  filterMenuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.addEventListener("click", event => {
  if (!productFilterMenu?.contains(event.target)) {
    productFilterMenu?.classList.remove("open");
    filterMenuToggle?.setAttribute("aria-expanded", "false");
  }
});

imageViewerClose?.addEventListener("click", closeImageViewer);
imageViewerBackdrop?.addEventListener("click", closeImageViewer);
imageViewerStage?.addEventListener("click", event => {
  if (event.target === imageViewerStage) closeImageViewer();
});

document.querySelector("#siteSearch").addEventListener("search", event => {
  state.query = event.target.value;
  state.wishlistOnly = false;
  renderProducts();
});

document.querySelector("#cartButton").addEventListener("click", openDrawer);
document.querySelector("#closeCart").addEventListener("click", closeDrawer);
document.querySelector("#drawerBackdrop").addEventListener("click", closeDrawer);
document.querySelector("#wishlistButton").addEventListener("click", () => {
  state.wishlistOnly = true;
  state.query = "";
  document.querySelector("#siteSearch").value = "";
  renderProducts();
  document.querySelector("#featured").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll("[data-drawer='cart']").forEach(button => button.addEventListener("click", openDrawer));
document.querySelectorAll("[data-drawer='wishlist']").forEach(button => button.addEventListener("click", () => {
  state.filter = "all";
  state.query = "";
  state.wishlistOnly = true;
  document.querySelector("#siteSearch").value = "";
  renderProducts();
  window.location.hash = "featured";
}));

document.querySelector("[data-quick='reorder']").addEventListener("click", () => {
  ["ES-CUP-250", "ES-PLT-10", "ES-NPK-200"].forEach(addToCart);
  openDrawer();
});

document.querySelectorAll("[data-product-jump]").forEach(link => link.addEventListener("click", event => {
  state.filter = "all";
  state.query = event.currentTarget.dataset.productJump;
  document.querySelector("#siteSearch").value = state.query;
  document.querySelectorAll("#filterPills button").forEach(button => button.classList.toggle("active", button.dataset.category === "all"));
  renderProducts();
}));

document.querySelector("[data-track='live']").addEventListener("click", () => {
  document.querySelector("#tracking").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("[data-filter='all']").addEventListener("click", () => {
  document.querySelector("#featured").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#bulkForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = `Hi Eco Serve, I need a custom branding and bulk quote. Name: ${data.get("name")}, Mobile: ${data.get("mobile")}, Business: ${data.get("business") || "N/A"}, Products: ${data.get("products")}, Quantity: ${data.get("quantity")}, Branding details: ${data.get("customization") || "N/A"}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

if (chatbotToggle) {
  chatbotToggle.addEventListener("click", () => {
    const isOpen = chatbotPanel?.getAttribute("aria-hidden") === "false";
    setChatbotOpen(!isOpen);
  });
}

if (chatbotClose) {
  chatbotClose.addEventListener("click", () => setChatbotOpen(false));
}

if (chatbotForm) {
  chatbotForm.addEventListener("submit", event => {
    event.preventDefault();
    const message = chatbotInput.value;
    chatbotInput.value = "";
    handleChatPrompt(message);
  });
}

document.querySelectorAll("[data-chat-prompt]").forEach(button => {
  button.addEventListener("click", () => handleChatPrompt(button.dataset.chatPrompt));
});

document.addEventListener("keydown", event => {
  const galleryRow = event.target.closest(".product-kind-row");
  if (galleryRow && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
    event.preventDefault();
    galleryRow.scrollBy({ left: (event.key === "ArrowRight" ? 1 : -1) * galleryRow.clientWidth * .82, behavior: "smooth" });
    return;
  }
  if (handleImageViewerKeydown(event)) return;
  if ((event.key === "Enter" || event.key === " ") && event.target.closest(".custom-product-card, .sugarcane-media")) {
    event.preventDefault();
    const payload = imageViewerPayloadFromTrigger(event.target.closest(".custom-product-card, .sugarcane-media"));
    if (payload) openImageViewer(payload, event.target);
    return;
  }
  if (event.key === "Escape") {
    setChatbotOpen(false);
    productFilterMenu?.classList.remove("open");
    filterMenuToggle?.setAttribute("aria-expanded", "false");
  }
});

window.addEventListener("resize", () => {
  document.querySelectorAll(".product-kind-row").forEach(updateGalleryButtons);
});

function showToast(message) {
  const toast = document.querySelector("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function toggleCompare(sku, enabled) {
  if (enabled && state.compare.size >= 4) { showToast("You can compare up to 4 products."); renderProducts(); return; }
  enabled ? state.compare.add(sku) : state.compare.delete(sku);
  renderCompareTray();
}

function renderCompareTray() {
  const tray = document.querySelector("#compareTray");
  const selected = [...state.compare].map(productBySku).filter(Boolean);
  tray?.setAttribute("aria-hidden", String(!selected.length));
  document.querySelector("#compareCount").textContent = `${selected.length} of 4 selected`;
  document.querySelector("#compareMini").innerHTML = selected.map(item => `<img src="${item.image}" alt="${item.name}" title="${item.name}">`).join("");
  document.querySelector("#openCompare").disabled = selected.length < 2;
}

const complementaryProducts = {
  Cups:["ES-NPK-200","ES-WSP-100","ES-CAT-KIT"],
  Plates:["ES-WSP-100","ES-WFK-100","ES-NPK-200","ES-BWL-500"],
  Cutlery:["ES-PLT-10","ES-NPK-200","ES-BWL-500"],
  Bulk:["ES-CUP-250","ES-PLT-10","ES-WSP-100"]
};

function recommendationCard(product) {
  const intelligence=productIntelligence[product.sku]||{};
  return `<article class="recommendation-card" data-preview-sku="${product.sku}"><button class="product-preview-button" type="button" data-preview-sku="${product.sku}" aria-label="View ${product.name}"><img src="${product.image}" alt="${product.name}" loading="lazy"></button><div>${intelligence.bestSeller?'<span class="recommendation-badge">Best seller</span>':intelligence.newArrival?'<span class="recommendation-badge new">New</span>':''}<h3>${product.name}</h3><p>&#9733; ${product.rating} &middot; ${product.stock} in stock</p><strong>${rupees(product.price)}</strong><button class="btn secondary" type="button" data-add="${product.sku}">Add to cart</button></div></article>`;
}

function renderRecommendations() {
  const root=document.querySelector("#recommendationRails"); if(!root)return;
  const recent=(state.recentlyViewed||[]).map(productBySku).filter(Boolean);
  const signals=unique([...state.cart.keys(),...state.wishlist,...(state.recentlyViewed||[])]).map(productBySku).filter(Boolean);
  const favoriteCategories=signals.reduce((map,p)=>(map[p.category]=(map[p.category]||0)+1,map),{});
  const personalized=[...products].sort((a,b)=>{const ai=productIntelligence[a.sku]||{},bi=productIntelligence[b.sku]||{};return ((favoriteCategories[b.category]||0)*30+(bi.popularity||0)+b.rating*3)-((favoriteCategories[a.category]||0)*30+(ai.popularity||0)+a.rating*3)}).filter(p=>!state.cart.has(p.sku)).slice(0,6);
  const trending=[...products].sort((a,b)=>(productIntelligence[b.sku]?.popularity||0)-(productIntelligence[a.sku]?.popularity||0)).slice(0,6);
  const bestSellers=products.filter(p=>productIntelligence[p.sku]?.bestSeller).sort((a,b)=>(productIntelligence[b.sku]?.sales||0)-(productIntelligence[a.sku]?.sales||0)).slice(0,6);
  const newArrivals=products.filter(p=>productIntelligence[p.sku]?.newArrival).slice(0,6);
  const cartCategories=unique([...state.cart.keys()].map(productBySku).filter(Boolean).map(p=>p.category));
  const related=unique(cartCategories.flatMap(category=>complementaryProducts[category]||[])).filter(sku=>!state.cart.has(sku)).map(productBySku).filter(Boolean).slice(0,6);
  const rails=[signals.length&&["Recommended For You","Based on your browsing, wishlist and cart",personalized], ["Trending Products","Popular and highly rated at Eco Serve",trending], ["Best Sellers","Customer favourites with strong catalogue performance",bestSellers], newArrivals.length&&["New Arrivals","Fresh additions to the Eco Serve range",newArrivals], recent.length&&["Recently Viewed","Jump back into products you explored",recent.slice(0,6)], related.length&&["Complete Your Order","Useful additions based on your cart",related]].filter(Boolean);
  const bundleSkus=state.cart.size?[...state.cart.keys()].slice(0,1).concat(related.slice(0,3).map(p=>p.sku)): ["ES-CUP-250","ES-PLT-10","ES-WSP-100","ES-NPK-200"];
  root.innerHTML=rails.map(([title,subtitle,items])=>`<section class="recommendation-rail"><div class="product-kind-head"><div><h3>${title}</h3><span>${subtitle}</span></div></div><div class="recommendation-row">${items.map(recommendationCard).join("")}</div></section>`).join("")+`<section class="bundle-offer"><div><span class="recommendation-badge">Frequently bought together</span><h3>Eco Serve Party Essentials Bundle</h3><p>${bundleSkus.map(productBySku).filter(Boolean).map(p=>p.name).join(" + ")}</p></div><button class="btn primary" type="button" data-add-bundle="${bundleSkus.join(",")}">Add all to cart</button></section>`;
}

function openModal(id) { const modal = document.getElementById(id); modal?.setAttribute("aria-hidden", "false"); document.body.classList.add("modal-open"); setTimeout(() => modal?.querySelector("input, button")?.focus(), 40); }
function closeModal(id) { document.getElementById(id)?.setAttribute("aria-hidden", "true"); if (![...document.querySelectorAll(".app-modal")].some(item => item.getAttribute("aria-hidden") === "false")) document.body.classList.remove("modal-open"); }

document.querySelector("#accountButton")?.addEventListener("click", () => openModal("accountModal"));
document.querySelectorAll("[data-close-modal]").forEach(button => button.addEventListener("click", () => closeModal(button.dataset.closeModal)));
document.querySelector("#themeToggle")?.addEventListener("click", () => { document.documentElement.dataset.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; saveStore(); });
document.querySelector("#clearCompare")?.addEventListener("click", () => { state.compare.clear(); renderCompareTray(); renderProducts(); });
document.querySelector("#openCompare")?.addEventListener("click", () => {
  const selected = [...state.compare].map(productBySku).filter(Boolean);
  document.querySelector("#compareTable").innerHTML = `<table><thead><tr><th>Feature</th>${selected.map(p => `<th><img src="${p.image}" alt=""><strong>${p.name}</strong></th>`).join("")}</tr></thead><tbody><tr><th>Price</th>${selected.map(p => `<td>${rupees(p.price)} <del>${rupees(p.mrp)}</del></td>`).join("")}</tr><tr><th>Rating</th>${selected.map(p => `<td>&#9733; ${p.rating}</td>`).join("")}</tr><tr><th>Category</th>${selected.map(p => `<td>${p.category}</td>`).join("")}</tr><tr><th>Availability</th>${selected.map(p => `<td>${p.stock} in stock</td>`).join("")}</tr><tr><th>Discount</th>${selected.map(p => `<td>${discount(p)}% off</td>`).join("")}</tr></tbody></table>`;
  openModal("compareModal");
});

document.querySelectorAll("#priceFilter, #ratingFilter, #sortProducts, #stockFilter, #materialFilter, #capacityFilter, #ecoFilter, #bestSellerFilter").forEach(control => control.addEventListener("change", () => { state.maxPrice = document.querySelector("#priceFilter").value === "all" ? Infinity : Number(document.querySelector("#priceFilter").value); state.minRating = Number(document.querySelector("#ratingFilter").value); state.sort = document.querySelector("#sortProducts").value; state.inStockOnly = document.querySelector("#stockFilter").checked; state.material=document.querySelector("#materialFilter").value; state.capacity=document.querySelector("#capacityFilter").value; state.ecoOnly=document.querySelector("#ecoFilter").checked; state.bestSellerOnly=document.querySelector("#bestSellerFilter").checked; renderProducts(); }));
document.querySelector("#clearFilters")?.addEventListener("click", () => { state.maxPrice=Infinity; state.minRating=0; state.sort="recommended"; state.inStockOnly=false; state.material="all"; state.capacity="all"; state.ecoOnly=false; state.bestSellerOnly=false; ["priceFilter","ratingFilter","sortProducts","materialFilter","capacityFilter"].forEach(id => document.getElementById(id).selectedIndex=0); ["stockFilter","ecoFilter","bestSellerFilter"].forEach(id=>document.getElementById(id).checked=false); renderProducts(); });

const searchInput = document.querySelector("#siteSearch");
let searchDebounce;
searchInput?.addEventListener("input", () => { clearTimeout(searchDebounce); searchDebounce=setTimeout(()=>{const q=searchInput.value.trim(),box=document.querySelector("#searchSuggestions"),ranked=products.map(product=>({product,score:searchScore(product,q)})).filter(item=>!q||item.score>12).sort((a,b)=>b.score-a.score).slice(0,6).map(item=>item.product),recent=(state.searchHistory||[]).slice(0,3); state.query=q;state.wishlistOnly=false;renderProducts();box.innerHTML=`${q?`<small class="suggestion-label">Best matches</small>`:`<small class="suggestion-label">Recent searches</small>${recent.map(term=>`<button type="button" data-suggest="${term}"><span>${term}</span></button>`).join("")}<small class="suggestion-label">Trending products</small>`}${ranked.map(p=>`<button type="button" data-suggest="${p.name}"><img src="${p.image}" alt=""><span>${p.name}<small>${productIntelligence[p.sku]?.bestSeller?"Best seller · ":""}${rupees(p.price)}</small></span></button>`).join("")}`;box.classList.toggle("open",!!(ranked.length||recent.length));rememberSearch(q,ranked.length);},180); });
document.querySelector("#searchSuggestions")?.addEventListener("click", event => { const suggestion=event.target.closest("[data-suggest]"); if (!suggestion) return; searchInput.value=suggestion.dataset.suggest; state.query=suggestion.dataset.suggest; event.currentTarget.classList.remove("open"); renderProducts(); });

document.querySelector("#voiceSearch")?.addEventListener("click", () => { const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition; if (!Recognition) return showToast("Voice search is not supported in this browser."); const recognition=new Recognition(); recognition.lang="en-IN"; recognition.onstart=()=>showToast("Listening..."); recognition.onresult=event=>{ searchInput.value=event.results[0][0].transcript; state.query=searchInput.value; renderProducts(); }; recognition.onerror=()=>showToast("I could not hear that. Please try again."); recognition.start(); });
document.querySelector("#imageSearchButton")?.addEventListener("click",()=>document.querySelector("#imageSearchInput")?.click());
document.querySelector("#imageSearchInput")?.addEventListener("change",event=>{if(event.target.files?.length)showToast("Image search is ready for a vision API connection. No product match was guessed.");event.target.value="";});
document.querySelector("#checkDelivery")?.addEventListener("click", () => { const pin=document.querySelector("#pincode").value.trim(); document.querySelector("#deliveryEstimate").textContent=/^[1-9][0-9]{5}$/.test(pin) ? "Delivery available. Estimated arrival: 10-30 minutes (confirm at checkout)." : "Enter a valid 6-digit Indian PIN code."; });
document.querySelector("#applyCoupon")?.addEventListener("click", () => { const code=document.querySelector("#couponCode").value.trim().toUpperCase(); state.coupon=code === "ECO10" ? code : null; document.querySelector("#couponMessage").textContent=state.coupon ? "ECO10 applied: 10% off up to Rs. 100." : "Coupon not recognized."; renderCart(); });
document.querySelector("#authForm")?.addEventListener("submit", event => { event.preventDefault(); closeModal("accountModal"); showToast("Account demo complete. Connect authentication keys to sign in for real."); });
document.querySelector("#googleLogin")?.addEventListener("click", () => showToast("Add your Google OAuth credentials to enable sign-in."));
document.querySelector("#forgotPassword")?.addEventListener("click", () => showToast("Password reset requires a connected authentication provider."));

loadStore();

renderCategories();
renderProducts();
renderCart();
renderCompareTray();
renderRecommendations();
enhancePreviewTriggers();
