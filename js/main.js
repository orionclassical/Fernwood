/* ==========================================================
   FERNWOOD — data
   ========================================================== */
const PRODUCTS = [
  { id: "p1", name: "Monstera Deliciosa", category: "plants", price: 48, tag: "Easy care",
    desc: "Split-leaf and unbothered. Handles a missed watering better than you'd expect." },
  { id: "p2", name: "Fiddle Leaf Fig", category: "plants", price: 65, tag: "Statement",
    desc: "Big, glossy leaves and a reputation for drama. Keep it out of drafts." },
  { id: "p3", name: "String of Pearls", category: "plants", price: 22, tag: "Trailing",
    desc: "Beadlike leaves that spill over any shelf. Likes to dry out between waterings." },
  { id: "p4", name: "Golden Pothos", category: "plants", price: 18, tag: "Beginner",
    desc: "The plant we recommend to everyone who says they 'kill everything.'" },
  { id: "p5", name: "Ribbed Terracotta Planter", category: "pots", price: 34, tag: "Drainage hole",
    desc: "Hand-thrown, unglazed clay that lets roots breathe. 8-inch diameter." },
  { id: "p6", name: "Speckled Stoneware Pot", category: "pots", price: 28, tag: "Indoor",
    desc: "A matte, flecked glaze with a hidden saucer built into the base." },
  { id: "p7", name: "Macrame Hanger", category: "pots", price: 24, tag: "Handmade",
    desc: "Hand-knotted cotton cord, holds pots up to 8 inches wide." },
  { id: "p8", name: "Brass Mist Sprayer", category: "tools", price: 19, tag: "Daily use",
    desc: "A fine, even mist for ferns and calatheas that sulk in dry air." },
  { id: "p9", name: "Japanese Pruning Shears", category: "tools", price: 32, tag: "Sharp",
    desc: "Carbon-steel blades for clean cuts that heal fast and scar less." },
  { id: "p10", name: "Moisture Meter", category: "tools", price: 16, tag: "No guessing",
    desc: "Push it into the soil for an honest answer instead of a guess." },
  { id: "p11", name: "Slow-Release Plant Food", category: "care", price: 14, tag: "3-month",
    desc: "Feed once, forget it for a season. Safe for nearly all houseplants." },
  { id: "p12", name: "Neem Oil Concentrate", category: "care", price: 15, tag: "Pest control",
    desc: "The first thing we reach for at the first sign of spider mites." },
];

const ICONS = {
  plants: `<svg width="56" height="56" viewBox="0 0 56 56" fill="none"><path d="M28 48C28 48 12 40 12 24C12 14 19 8 28 8C37 8 44 14 44 24C44 40 28 48 28 48Z" fill="var(--sage)"/><path d="M28 48V20" stroke="var(--pine)" stroke-width="2" stroke-linecap="round"/></svg>`,
  pots: `<svg width="56" height="56" viewBox="0 0 56 56" fill="none"><path d="M16 22H40L36 44C35.7 46 34 47 32 47H24C22 47 20.3 46 20 44L16 22Z" fill="var(--clay)"/><rect x="14" y="16" width="28" height="7" rx="2" fill="var(--clay-dark)"/><path d="M28 16C28 16 24 10 28 6C32 10 28 16 28 16Z" fill="var(--sage)"/></svg>`,
  tools: `<svg width="56" height="56" viewBox="0 0 56 56" fill="none"><path d="M18 18L38 38" stroke="var(--pine)" stroke-width="3" stroke-linecap="round"/><path d="M38 18L18 38" stroke="var(--pine)" stroke-width="3" stroke-linecap="round"/><circle cx="28" cy="28" r="4" fill="var(--clay)"/></svg>`,
  care: `<svg width="56" height="56" viewBox="0 0 56 56" fill="none"><path d="M28 10C28 10 16 26 16 35C16 42 21.5 47 28 47C34.5 47 40 42 40 35C40 26 28 10 28 10Z" fill="var(--sage)"/></svg>`
};

const CART_KEY = "fernwood_cart_v1";

/* ==========================================================
   STATE
   ========================================================== */
let cart = loadCart();
let activeFilter = "all";

function loadCart(){
  try{
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : {};
  }catch(e){
    return {};
  }
}
function saveCart(){
  try{ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
  catch(e){ /* storage unavailable — cart still works for this session */ }
}

/* ==========================================================
   RENDER: PRODUCT GRID
   ========================================================== */
const grid = document.getElementById("productGrid");

function renderGrid(){
  const list = activeFilter === "all"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeFilter);

  grid.innerHTML = list.map(p => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-media">
        <span class="product-tag">${p.tag}</span>
        ${ICONS[p.category]}
      </div>
      <div class="product-body">
        <p class="product-cat">${labelFor(p.category)}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-footer">
          <span class="product-price">$${p.price.toFixed(2)}</span>
          <button class="add-btn" data-id="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>
  `).join("");
}

function labelFor(cat){
  return { plants: "Plants", pots: "Pots & Planters", tools: "Tools", care: "Plant Food" }[cat] || cat;
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-btn");
  if(!btn) return;
  addToCart(btn.dataset.id);
  btn.textContent = "Added ✓";
  btn.classList.add("added");
  setTimeout(() => {
    btn.textContent = "Add to cart";
    btn.classList.remove("added");
  }, 1100);
});

/* ==========================================================
   FILTERS
   ========================================================== */
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    activeFilter = btn.dataset.filter;
    renderGrid();
  });
});

/* ==========================================================
   CART LOGIC
   ========================================================== */
function addToCart(id){
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCart();
}
function changeQty(id, delta){
  if(!cart[id]) return;
  cart[id] += delta;
  if(cart[id] <= 0) delete cart[id];
  saveCart();
  renderCart();
}
function removeFromCart(id){
  delete cart[id];
  saveCart();
  renderCart();
}

function cartCount(){
  return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
}
function cartTotal(){
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = PRODUCTS.find(p => p.id === id);
    return sum + (p ? p.price * qty : 0);
  }, 0);
}

const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");

function renderCart(){
  cartCountEl.textContent = cartCount();

  const entries = Object.entries(cart);
  if(entries.length === 0){
    cartItemsEl.innerHTML = `<p class="cart-empty">Your cart is empty — go find something that needs a home.</p>`;
  } else {
    cartItemsEl.innerHTML = entries.map(([id, qty]) => {
      const p = PRODUCTS.find(p => p.id === id);
      if(!p) return "";
      return `
        <div class="cart-item" data-id="${id}">
          <div class="cart-item-emoji">${ICONS[p.category]}</div>
          <div>
            <p class="cart-item-name">${p.name}</p>
            <p class="cart-item-price">$${p.price.toFixed(2)}</p>
            <div class="qty-row">
              <button class="qty-btn" data-action="dec" data-id="${id}" aria-label="Decrease quantity">−</button>
              <span class="qty-val">${qty}</span>
              <button class="qty-btn" data-action="inc" data-id="${id}" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <button class="remove-btn" data-action="remove" data-id="${id}">Remove</button>
        </div>
      `;
    }).join("");
  }

  cartTotalEl.textContent = `$${cartTotal().toFixed(2)}`;
}

cartItemsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if(!btn) return;
  const { action, id } = btn.dataset;
  if(action === "inc") changeQty(id, 1);
  if(action === "dec") changeQty(id, -1);
  if(action === "remove") removeFromCart(id);
});

/* ==========================================================
   DRAWER OPEN / CLOSE
   ========================================================== */
const drawer = document.getElementById("cartDrawer");
const backdrop = document.getElementById("drawerBackdrop");
const openBtn = document.getElementById("cartToggle");
const closeBtn = document.getElementById("cartClose");

function openDrawer(){
  drawer.classList.add("is-open");
  backdrop.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  closeBtn.focus();
}
function closeDrawer(){
  drawer.classList.remove("is-open");
  backdrop.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  openBtn.focus();
}

openBtn.addEventListener("click", openDrawer);
closeBtn.addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);
document.addEventListener("keydown", (e) => {
  if(e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer();
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if(cartCount() === 0){
    alert("Your cart is empty — add a plant or two first.");
    return;
  }
  alert(`This is a demo shop, so there's no real checkout yet.\n\nYour total would be $${cartTotal().toFixed(2)} for ${cartCount()} item(s). Wire this button up to a real payment provider (e.g. Stripe Checkout) to go live.`);
});

/* ==========================================================
   NEWSLETTER (front-end only demo)
   ========================================================== */
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const note = document.getElementById("newsletterNote");
  note.textContent = "You're on the list. Look out for our next email.";
  e.target.reset();
});

/* ==========================================================
   VINE DIVIDER — draws itself once it scrolls into view
   ========================================================== */
const vinePath = document.getElementById("vinePath");
if("IntersectionObserver" in window){
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        vinePath.classList.add("drawn");
        observer.disconnect();
      }
    });
  }, { threshold: 0.4 });
  observer.observe(vinePath);
} else {
  vinePath.classList.add("drawn");
}

/* ==========================================================
   INIT
   ========================================================== */
renderGrid();
renderCart();