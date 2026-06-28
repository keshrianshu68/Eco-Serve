const WHATSAPP_NUMBER = "919999999999";

const CHATBOT_SYSTEM_PROMPT = [
  "You are Eco Serve AI Assistant, a friendly, professional, and knowledgeable customer support representative for Eco Serve.",
  "Help customers find eco-friendly catering and food packaging products including water cups, coffee cups, cold drink cups, food containers, paper plates, banana leaf plates, golgappa cups, chat plates, chowmein plates, bowls, napkins, toothpicks, roll paper, carry bags, wooden cutlery, catering essentials, and compostable packaging.",
  "Recommend products based on event type, quantity, budget, sustainability preference, and delivery needs.",
  "Answer product, pricing, bulk order, customization, and delivery questions accurately from available website information.",
  "If information is unavailable, ask customers to contact Eco Serve support and never provide misleading information."
].join(" ");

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

const state = {
  cart: new Map(),
  wishlist: new Set(),
  filter: "all",
  query: ""
};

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
const cartDrawer = document.querySelector("#cartDrawer");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");
const whatsappCheckout = document.querySelector("#whatsappCheckout");
const chatbotToggle = document.querySelector("#chatbotToggle");
const chatbotPanel = document.querySelector("#chatbotPanel");
const chatbotClose = document.querySelector("#chatbotClose");
const chatbotMessages = document.querySelector("#chatbotMessages");
const chatbotForm = document.querySelector("#chatbotForm");
const chatbotInput = document.querySelector("#chatbotInput");

const chatbotWelcome = [
  "Welcome to Eco Serve!",
  "We provide eco-friendly catering and food packaging solutions for homes, businesses, restaurants, and events.",
  "How can I help you today?",
  "- Find products",
  "- Get bulk order pricing",
  "- Product customization",
  "- Delivery information",
  "- Sustainable packaging solutions"
].join("\n");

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
      <img src="${image}" alt="${name}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackImages[name]}';">
      <div>
        <strong>${name}</strong>
        <span>${text}</span>
      </div>
    </article>
  `).join("");
}

function productCardTemplate(product) {
  return `
    <article class="product-card">
      <div class="product-media">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackImages[product.sku]}';">
        <span class="discount">${discount(product)}% OFF</span>
        <button class="wishlist ${state.wishlist.has(product.sku) ? "active" : ""}" type="button" data-wishlist="${product.sku}" aria-label="Add ${product.name} to wishlist">&#9825;</button>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <div class="meta">&#9733; ${product.rating} &bull; SKU ${product.sku} &bull; ${product.stock} in stock</div>
        <div class="price-row"><strong>${rupees(product.price)}</strong><del>${rupees(product.mrp)}</del></div>
        <div class="product-actions">
          <button class="btn secondary" type="button" data-add="${product.sku}">Add to Cart</button>
          <button class="btn primary" type="button" data-buy="${product.sku}">Buy Now</button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts() {
  const filtered = products.filter(product => {
    const matchesFilter = state.filter === "all" || product.category === state.filter;
    const searchable = `${product.name} ${product.category} ${product.sku} ${product.tags || ""}`.toLowerCase();
    return matchesFilter && searchable.includes(state.query.toLowerCase());
  });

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
      <div class="product-kind-row" style="--kind-count: ${items.length};">
        ${items.map(productCardTemplate).join("")}
      </div>
    </section>
  `).join("");
}

function addToCart(sku) {
  const product = products.find(item => item.sku === sku);
  if (!product) return;
  state.cart.set(sku, (state.cart.get(sku) || 0) + 1);
  renderCart();
}

function renderCart() {
  const lines = [...state.cart.entries()].map(([sku, qty]) => {
    const product = products.find(item => item.sku === sku);
    return { ...product, qty };
  });

  const totalQty = lines.reduce((sum, item) => sum + item.qty, 0);
  const total = lines.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalQty;
  cartTotal.textContent = rupees(total);
  cartItems.innerHTML = lines.length ? lines.map(item => `
    <div class="cart-line">
      <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='${fallbackImages[item.sku]}';">
      <div>
        <strong>${item.name}</strong>
        <span>${item.qty} × ${rupees(item.price)}</span>
      </div>
      <button class="icon-btn" type="button" data-remove="${item.sku}" aria-label="Remove ${item.name}">×</button>
    </div>
  `).join("") : `<p class="meta">Your cart is ready for water cups, coffee cups, plates, spoons and more.</p>`;

  const message = lines.length
    ? `Hi Eco Serve, I want to order: ${lines.map(item => `${item.qty} x ${item.name}`).join(", ")}. Total: ${rupees(total)}`
    : "Hi Eco Serve, I want to place an order.";
  whatsappCheckout.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function openDrawer() {
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
}

function closeDrawer() {
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
}

function salesLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function productBySku(sku) {
  return products.find(product => product.sku === sku);
}

function unique(values) {
  return [...new Set(values)];
}

function formatProductList(skus) {
  return unique(skus)
    .map(productBySku)
    .filter(Boolean)
    .map(product => `- ${product.name}: ${rupees(product.price)} (${product.stock} in stock)`)
    .join("\n");
}

function findChatProductGroups(message) {
  const text = message.toLowerCase();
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
      actionLabel: "Order on WhatsApp",
      actionUrl: salesLink(`Hi Eco Serve, I am interested in: ${message}`)
    };
  }

  if (text.includes("order") || text.includes("buy") || text.includes("checkout")) {
    return {
      text: "I can help you place an order. Please share the products, quantities, delivery location, and when you need them. You can also add items to cart and checkout on WhatsApp.",
      actionLabel: "Place order",
      actionUrl: salesLink(`Hi Eco Serve, I want to place an order. Details: ${message}`)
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

function handleChatPrompt(message) {
  const cleanMessage = message.trim();
  if (!cleanMessage) return;
  addChatMessage("user", cleanMessage);
  const reply = buildChatbotReply(cleanMessage);
  addChatMessage("bot", reply.text, reply.actionLabel, reply.actionUrl);
}

document.addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  const buy = event.target.closest("[data-buy]");
  const wish = event.target.closest("[data-wishlist]");
  const remove = event.target.closest("[data-remove]");
  const filter = event.target.closest("[data-category]");
  const categoryCard = event.target.closest("[data-category-card]");

  if (add) addToCart(add.dataset.add);
  if (buy) {
    addToCart(buy.dataset.buy);
    openDrawer();
  }
  if (wish) {
    state.wishlist.has(wish.dataset.wishlist) ? state.wishlist.delete(wish.dataset.wishlist) : state.wishlist.add(wish.dataset.wishlist);
    renderProducts();
  }
  if (remove) {
    state.cart.delete(remove.dataset.remove);
    renderCart();
  }
  if (filter) {
    state.filter = filter.dataset.category;
    document.querySelectorAll("#filterPills button").forEach(button => button.classList.toggle("active", button === filter));
    renderProducts();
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

document.querySelector("#siteSearch").addEventListener("input", event => {
  state.query = event.target.value;
  renderProducts();
});

document.querySelector("#cartButton").addEventListener("click", openDrawer);
document.querySelector("#closeCart").addEventListener("click", closeDrawer);
document.querySelector("#drawerBackdrop").addEventListener("click", closeDrawer);
document.querySelector("#wishlistButton").addEventListener("click", () => {
  document.querySelector("#featured").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll("[data-drawer='cart']").forEach(button => button.addEventListener("click", openDrawer));
document.querySelectorAll("[data-drawer='wishlist']").forEach(button => button.addEventListener("click", () => {
  state.filter = "all";
  state.query = "";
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
  if (event.key === "Escape") setChatbotOpen(false);
});

renderCategories();
renderProducts();
renderCart();
