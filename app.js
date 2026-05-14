const WHATSAPP_NUMBER = "5493510000000";
const MERCADO_PAGO_LINK = "https://www.mercadopago.com.ar/";
const CART_KEY = "minimarketCordobaCart";
const HISTORY_KEY = "minimarketCordobaHistory";

const products = [
  { id: 1, category: "Lácteos", name: "Leche Entera", price: 1200, icon: "🥛", description: "Sachet fresco de un litro.", quality: "Rica en calcio", offer: true },
  { id: 2, category: "Lácteos", name: "Leche Descremada", price: 1250, icon: "🥛", description: "Liviana para todos los días.", quality: "Baja en grasa" },
  { id: 3, category: "Lácteos", name: "Yogur Frutilla", price: 980, icon: "🍓", description: "Cremoso con sabor frutal.", quality: "Textura suave", offer: true },
  { id: 4, category: "Lácteos", name: "Yogur Natural", price: 930, icon: "🥣", description: "Ideal para desayunos.", quality: "Sin agregados" },
  { id: 5, category: "Lácteos", name: "Queso Cremoso", price: 2600, icon: "🧀", description: "Porción práctica para cocinar.", quality: "Se derrite fácil" },
  { id: 6, category: "Lácteos", name: "Manteca", price: 1450, icon: "🧈", description: "Panificados más sabrosos.", quality: "Sabor clásico" },
  { id: 7, category: "Lácteos", name: "Crema de Leche", price: 1550, icon: "🥛", description: "Para salsas y postres.", quality: "Doble uso" },
  { id: 8, category: "Lácteos", name: "Dulce de Leche", price: 2100, icon: "🍯", description: "Pote familiar tradicional.", quality: "Bien cremoso" },
  { id: 9, category: "Lácteos", name: "Ricota Fresca", price: 1800, icon: "🧀", description: "Para tartas y pastas.", quality: "Fresca del día" },
  { id: 10, category: "Lácteos", name: "Postre Chocolate", price: 760, icon: "🍫", description: "Postrecito individual.", quality: "Listo para comer" },

  { id: 11, category: "Fiambres", name: "Jamon Cocido", price: 3200, icon: "🥪", description: "Feteado fino por 200 g.", quality: "Muy tierno", offer: true },
  { id: 12, category: "Fiambres", name: "Queso Barra", price: 2900, icon: "🧀", description: "Feteado para sandwiches.", quality: "Corte parejo" },
  { id: 13, category: "Fiambres", name: "Salame Milan", price: 3800, icon: "🍖", description: "Picada clasica por 200 g.", quality: "Sabor intenso" },
  { id: 14, category: "Fiambres", name: "Mortadela", price: 1800, icon: "🥓", description: "Familiar y rendidora.", quality: "Precio amigo" },
  { id: 15, category: "Fiambres", name: "Paleta Cocida", price: 2300, icon: "🥪", description: "Feteado fresco.", quality: "Rinde mucho" },
  { id: 16, category: "Fiambres", name: "Bondiola", price: 4200, icon: "🍖", description: "Corte premium para picadas.", quality: "Ahumada" },
  { id: 17, category: "Fiambres", name: "Panceta Ahumada", price: 3900, icon: "🥓", description: "Ideal para cocinar.", quality: "Aroma intenso" },
  { id: 18, category: "Fiambres", name: "Queso Azul", price: 3600, icon: "🧀", description: "Porcion para picadas.", quality: "Sabor fuerte" },
  { id: 19, category: "Fiambres", name: "Lomito Ahumado", price: 4500, icon: "🥩", description: "Feteado premium.", quality: "Magro" },
  { id: 20, category: "Fiambres", name: "Chorizo Colorado", price: 2500, icon: "🌶️", description: "Para guisos y salsas.", quality: "Bien condimentado" },

  { id: 21, category: "Galletas", name: "Criollitas", price: 850, icon: "🍘", description: "Paquete clasico salado.", quality: "Mate perfecto" },
  { id: 22, category: "Galletas", name: "Dulces Vainilla", price: 920, icon: "🍪", description: "Galletitas para merienda.", quality: "Aroma casero" },
  { id: 23, category: "Galletas", name: "Chocolate Rellenas", price: 1150, icon: "🍫", description: "Relleno cremoso.", quality: "Doble sabor", offer: true },
  { id: 24, category: "Galletas", name: "Agua Light", price: 780, icon: "🍘", description: "Livianas y crocantes.", quality: "Bajas calorias" },
  { id: 25, category: "Galletas", name: "Salvado", price: 890, icon: "🌾", description: "Con fibra para desayuno.", quality: "Fuente de fibra" },
  { id: 26, category: "Galletas", name: "Pepas Membrillo", price: 990, icon: "🍪", description: "Clasicas dulces.", quality: "Relleno generoso" },
  { id: 27, category: "Galletas", name: "Bizcochitos", price: 760, icon: "🥨", description: "Saladitos para mate.", quality: "Super crocantes" },
  { id: 28, category: "Galletas", name: "Obleas Limon", price: 700, icon: "🧇", description: "Dulces y livianas.", quality: "Toque citrico" },
  { id: 29, category: "Galletas", name: "Cereal Mix", price: 1050, icon: "🌰", description: "Barrita energetica.", quality: "Practica" },
  { id: 30, category: "Galletas", name: "Cookies Chips", price: 1300, icon: "🍪", description: "Con chips de chocolate.", quality: "Muy tentadoras" },

  { id: 31, category: "Golosinas", name: "Alfajor Triple", price: 900, icon: "🍫", description: "Bano de chocolate.", quality: "Triple capa", offer: true },
  { id: 32, category: "Golosinas", name: "Caramelos Frutales", price: 650, icon: "🍬", description: "Bolsa surtida.", quality: "Mucho color" },
  { id: 33, category: "Golosinas", name: "Chupetines", price: 500, icon: "🍭", description: "Pack por unidad surtida.", quality: "Sabores varios" },
  { id: 34, category: "Golosinas", name: "Chocolate con Mani", price: 1200, icon: "🥜", description: "Tableta crocante.", quality: "Energia rapida" },
  { id: 35, category: "Golosinas", name: "Turron", price: 450, icon: "🍯", description: "Clasico dulce.", quality: "Economico" },
  { id: 36, category: "Golosinas", name: "Gomitas", price: 780, icon: "🍬", description: "Masticables surtidas.", quality: "Textura suave" },
  { id: 37, category: "Golosinas", name: "Barra Cereal", price: 680, icon: "🌰", description: "Snack para llevar.", quality: "Liviana" },
  { id: 38, category: "Golosinas", name: "Pastillas Menta", price: 560, icon: "🌿", description: "Aliento fresco.", quality: "Refrescantes" },
  { id: 39, category: "Golosinas", name: "Bombones", price: 1500, icon: "🍬", description: "Caja chica surtida.", quality: "Para regalar" },
  { id: 40, category: "Golosinas", name: "Alfajor Maicena", price: 820, icon: "🥥", description: "Con coco rallado.", quality: "Bien artesanal" },

  { id: 41, category: "Artículos de limpieza", name: "Lavandina", price: 1100, icon: "🧴", description: "Botella de un litro.", quality: "Desinfección diaria" },
  { id: 42, category: "Artículos de limpieza", name: "Detergente Limón", price: 950, icon: "🍋", description: "Para vajilla brillante.", quality: "Corta grasa", offer: true },
  { id: 43, category: "Artículos de limpieza", name: "Jabón en Polvo", price: 2400, icon: "🫧", description: "Bolsa de 800 g.", quality: "Ropa limpia" },
  { id: 44, category: "Artículos de limpieza", name: "Suavizante", price: 1900, icon: "🌸", description: "Fragancia floral.", quality: "Perfume duradero" },
  { id: 45, category: "Artículos de limpieza", name: "Desodorante Piso", price: 1300, icon: "🧼", description: "Limpieza perfumada.", quality: "Aroma intenso" },
  { id: 46, category: "Artículos de limpieza", name: "Esponja Multiuso", price: 420, icon: "🧽", description: "Doble cara resistente.", quality: "No raya" },
  { id: 47, category: "Artículos de limpieza", name: "Trapo Rejilla", price: 700, icon: "🧺", description: "Absorbente y durable.", quality: "Uso diario" },
  { id: 48, category: "Artículos de limpieza", name: "Limpiavidrios", price: 1450, icon: "✨", description: "Spray listo para usar.", quality: "Sin marcas" },
  { id: 49, category: "Artículos de limpieza", name: "Bolsas Residuos", price: 1600, icon: "🗑️", description: "Rollo reforzado.", quality: "Alta resistencia" },
  { id: 50, category: "Artículos de limpieza", name: "Alcohol Gel", price: 1250, icon: "🧴", description: "Higiene de manos.", quality: "Secado rápido" }
];

let cart = loadFromStorage(CART_KEY, []);
let history = loadFromStorage(HISTORY_KEY, []);
let activeCategory = "Todas";
let searchTerm = "";

const elements = {
  productsGrid: document.querySelector("#productsGrid"),
  categoryList: document.querySelector("#categoryList"),
  searchInput: document.querySelector("#searchInput"),
  clearSearchBtn: document.querySelector("#clearSearchBtn"),
  resultsLabel: document.querySelector("#resultsLabel"),
  emptyState: document.querySelector("#emptyState"),
  offersGrid: document.querySelector("#offersGrid"),
  cartDrawer: document.querySelector("#cartDrawer"),
  openCartBtn: document.querySelector("#openCartBtn"),
  closeCartBtn: document.querySelector("#closeCartBtn"),
  cartBackdrop: document.querySelector("#cartBackdrop"),
  cartCount: document.querySelector("#cartCount"),
  cartItems: document.querySelector("#cartItems"),
  subtotalAmount: document.querySelector("#subtotalAmount"),
  totalAmount: document.querySelector("#totalAmount"),
  checkoutBtn: document.querySelector("#checkoutBtn"),
  mercadoPagoBtn: document.querySelector("#mercadoPagoBtn"),
  historyList: document.querySelector("#historyList"),
  toastStack: document.querySelector("#toastStack")
};

function init() {
  renderCategories();
  renderOffers();
  renderProducts();
  renderCart();
  renderHistory();
  bindEvents();
}

function bindEvents() {
  elements.searchInput.addEventListener("input", (event) => {
    searchTerm = normalizeText(event.target.value.trim());
    renderProducts();
  });

  elements.clearSearchBtn.addEventListener("click", () => {
    searchTerm = "";
    activeCategory = "Todas";
    elements.searchInput.value = "";
    renderCategories();
    renderProducts();
  });

  elements.openCartBtn.addEventListener("click", openCart);
  elements.closeCartBtn.addEventListener("click", closeCart);
  elements.cartBackdrop.addEventListener("click", closeCart);
  elements.checkoutBtn.addEventListener("click", checkout);
  elements.mercadoPagoBtn.addEventListener("click", () => window.open(MERCADO_PAGO_LINK, "_blank"));

  document.querySelectorAll("input[name='payment']").forEach((radio) => {
    radio.addEventListener("change", updatePaymentView);
  });
}

function renderCategories() {
  const categories = ["Todas", ...new Set(products.map((product) => product.category))];
  elements.categoryList.innerHTML = categories.map((category) => {
    const total = category === "Todas" ? products.length : products.filter((product) => product.category === category).length;
    return `
      <button class="category-button ${category === activeCategory ? "active" : ""}" type="button" data-category="${category}">
        <span>${category}</span>
        <strong>${total}</strong>
      </button>
    `;
  }).join("");

  document.querySelectorAll(".category-button").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderCategories();
      renderProducts();
    });
  });
}

function renderOffers() {
  elements.offersGrid.innerHTML = products
    .filter((product) => product.offer)
    .slice(0, 3)
    .map((product) => `
      <article class="offer-card">
        <div>
          <h3>${product.name}</h3>
          <p>${formatPrice(product.price)} · ${product.quality}</p>
        </div>
        <span aria-hidden="true">${product.icon}</span>
      </article>
    `).join("");
}

function renderProducts() {
  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "Todas" || product.category === activeCategory;
    const searchText = normalizeText(`${product.name} ${product.category} ${product.description} ${product.quality}`);
    return matchesCategory && searchText.includes(searchTerm);
  });

  elements.resultsLabel.textContent = searchTerm
    ? `${filteredProducts.length} resultado(s) para "${searchTerm}"`
    : activeCategory === "Todas" ? "Catalogo completo" : activeCategory;

  elements.emptyState.classList.toggle("hidden", filteredProducts.length > 0);
  elements.productsGrid.innerHTML = filteredProducts.map((product) => `
    <article class="product-card">
      <div class="product-media" aria-hidden="true">${product.icon}</div>
      <div class="product-meta">
        <span class="price">${formatPrice(product.price)}</span>
        <span class="tag">${product.quality}</span>
      </div>
      <div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
      </div>
      <button class="add-button" type="button" data-id="${product.id}">Agregar al carrito</button>
    </article>
  `).join("");

  document.querySelectorAll(".add-button").forEach((button) => {
    button.addEventListener("click", () => addToCart(Number(button.dataset.id)));
  });
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  renderCart();
  showToast(`${product.name} agregado al carrito`);
  elements.openCartBtn.classList.add("pulse");
  setTimeout(() => elements.openCartBtn.classList.remove("pulse"), 220);
}

function renderCart() {
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const total = getCartTotal();
  elements.cartCount.textContent = itemCount;
  elements.subtotalAmount.textContent = formatPrice(total);
  elements.totalAmount.textContent = formatPrice(total);
  elements.checkoutBtn.disabled = cart.length === 0;

  if (cart.length === 0) {
    elements.cartItems.innerHTML = `
      <div class="empty-state">
        <span>🛒</span>
        <h3>Tu carrito esta vacio</h3>
        <p>Agrega productos para preparar el pedido.</p>
      </div>
    `;
    return;
  }

  elements.cartItems.innerHTML = cart.map((item) => `
    <article class="cart-item">
      <div class="cart-item-icon" aria-hidden="true">${item.icon}</div>
      <div>
        <h3>${item.name}</h3>
        <p>${formatPrice(item.price)} por unidad</p>
        <div class="item-actions">
          <div class="qty-control" aria-label="Cantidad de ${item.name}">
            <button type="button" data-action="decrease" data-id="${item.id}">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-action="increase" data-id="${item.id}">+</button>
          </div>
          <button class="remove-button" type="button" data-action="remove" data-id="${item.id}">Eliminar</button>
        </div>
      </div>
    </article>
  `).join("");

  elements.cartItems.querySelectorAll("button[data-action]").forEach((button) => {
    button.addEventListener("click", () => updateCartItem(Number(button.dataset.id), button.dataset.action));
  });
}

function updateCartItem(productId, action) {
  const item = cart.find((cartItem) => cartItem.id === productId);
  if (!item) return;

  if (action === "increase") item.quantity += 1;
  if (action === "decrease") item.quantity -= 1;
  if (action === "remove" || item.quantity <= 0) {
    cart = cart.filter((cartItem) => cartItem.id !== productId);
  }

  saveCart();
  renderCart();
}

function checkout() {
  if (cart.length === 0) {
    showToast("Agrega productos antes de finalizar");
    return;
  }

  const paymentMethod = getPaymentMethod();
  const total = getCartTotal();
  const purchase = {
    id: globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : String(Date.now()),
    date: new Date().toISOString(),
    items: cart.map((item) => ({ name: item.name, quantity: item.quantity, price: item.price })),
    total,
    paymentMethod
  };

  history = [purchase, ...history];
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  renderHistory();

  const message = buildWhatsAppMessage(purchase);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");

  cart = [];
  saveCart();
  renderCart();
  closeCart();
  showToast("Pedido guardado y enviado a WhatsApp");
}

function buildWhatsAppMessage(purchase) {
  const lines = purchase.items.map((item) => {
    const itemTotal = item.price * item.quantity;
    return `• ${item.quantity} x ${item.name} - ${formatPrice(itemTotal)}`;
  });

  return [
    "Hola Minimarket Córdoba, quiero realizar este pedido:",
    "",
    ...lines,
    "",
    `Total: ${formatPrice(purchase.total)}`,
    `Método de pago: ${purchase.paymentMethod}`,
    "",
    "Quedo atento/a para coordinar la entrega. Gracias!"
  ].join("\n");
}

function renderHistory() {
  if (history.length === 0) {
    elements.historyList.innerHTML = `
      <div class="empty-state">
        <span>🧾</span>
        <h3>Todavia no hay compras</h3>
        <p>Cuando finalices un pedido, aparecera aca.</p>
      </div>
    `;
    return;
  }

  const sortedHistory = [...history].sort((a, b) => new Date(b.date) - new Date(a.date));
  elements.historyList.innerHTML = sortedHistory.map((purchase) => `
    <article class="history-card">
      <div class="history-top">
        <strong>${formatDate(purchase.date)}</strong>
        <span class="tag">${purchase.paymentMethod}</span>
      </div>
      <ul>
        ${purchase.items.map((item) => `<li>${item.quantity} x ${item.name} · ${formatPrice(item.price * item.quantity)}</li>`).join("")}
      </ul>
      <div class="history-top">
        <span>Total</span>
        <strong class="price">${formatPrice(purchase.total)}</strong>
      </div>
    </article>
  `).join("");
}

function updatePaymentView() {
  const isTransfer = getPaymentMethod() === "Transferencia";
  elements.mercadoPagoBtn.classList.toggle("hidden", !isTransfer);
}

function getPaymentMethod() {
  return document.querySelector("input[name='payment']:checked").value;
}

function getCartTotal() {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

function openCart() {
  elements.cartDrawer.classList.add("open");
  elements.cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  elements.cartDrawer.classList.remove("open");
  elements.cartDrawer.setAttribute("aria-hidden", "true");
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function loadFromStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function formatPrice(value) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(value);
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function formatDate(date) {
  return new Intl.DateTimeFormat("es-AR", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(date));
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  elements.toastStack.appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
}

init();
