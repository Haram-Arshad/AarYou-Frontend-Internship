// Shared code used by every page
const $ = (selector) => document.querySelector(selector);
const app = $('#app');

// LocalStorage helpers
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));

// makes user typed text safe to put inside HTML
const safe = (text) => String(text ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const icons = () => lucide.createIcons();

// ---- cart ----
const getCart = () => load('fc_cart', {}); // { productId: quantity }
function setQty(id, qty) {
  const cart = getCart();
  if (qty <= 0) delete cart[id];
  else cart[id] = Math.min(qty, 20);
  save('fc_cart', cart);
  renderHeader();
  window.drawDrawer?.();
}
const cartItems = () =>
  Object.entries(getCart())
    .map(([id, qty]) => ({ ...products.find((p) => p.id === Number(id)), qty }))
    .filter((item) => item.id);
function totals() {
  const subtotal = cartItems().reduce((sum, i) => sum + i.price * i.qty, 0);
  const fee = subtotal ? deliveryFee(subtotal) : 0;
  const discount = load('fc_coupon', '') === 'FRESH10' ? Math.round(subtotal * 0.1) : 0;
  return { subtotal, fee, discount, total: subtotal + fee - discount };
}
function summary(action) {
  const t = totals();
  return `<aside class="card stack">
    <h2>Order summary</h2>
    <p class="row"><span>Subtotal</span><span>${money(t.subtotal)}</span></p>
    <p class="row"><span>Delivery</span><span>${t.fee ? money(t.fee) : 'Free'}</span></p>
    ${t.discount ? `<p class="row save"><span>Coupon FRESH10</span><span>− ${money(t.discount)}</span></p>` : ''}
    <div class="coupon"><input class="field" id="code" placeholder="Coupon code" aria-label="Coupon code"><button type="button" class="btn small" id="apply">Apply</button></div>
    <p class="row total"><span>Total</span><span>${money(t.total)}</span></p>
    ${action}
  </aside>`;
}

// ---- product card ----
function stepper(id, qty) {
  return `<span class="stepper">
    <button type="button" data-qty="${qty - 1}" data-id="${id}" aria-label="Decrease">−</button><b>${qty}</b>
    <button type="button" data-qty="${qty + 1}" data-id="${id}" aria-label="Increase">+</button>
  </span>`;
}
function productCard(p) {
  const qty = getCart()[p.id];
  const action = !p.inStock ? '<span class="error">Out of stock</span>'
    : qty ? stepper(p.id, qty)
    : `<button class="btn small" data-qty="1" data-id="${p.id}">+ Add</button>`;
  const wished = getWish().includes(p.id);
  return `<article class="card product" style="--c:${FILL[p.id]}">
    <span class="water" aria-hidden="true"></span>
    <button type="button" class="heart ${wished ? 'on' : ''}" data-wish="${p.id}" aria-label="Save to wishlist">${wished ? '♥' : '♡'}</button>
    <a href="product.html?id=${p.id}">
      <div class="thumb" style="background:${p.color}">${pic(p)}</div>
      <h3>${p.name}</h3>
    </a>
    <p class="muted">${p.unit} · ⭐ ${p.rating}</p>
    <div class="row"><b>${money(p.price)}</b>${action}</div>
  </article>`;
}

// any button with data-qty changes the cart, then the page redraws itself
document.addEventListener('click', (e) => {
  const button = e.target.closest('[data-qty]');
  if (!button) return;
  setQty(button.dataset.id, Number(button.dataset.qty));
  window.redraw?.();
});

// ---- wishlist ----
const getWish = () => load('fc_wish', []);

// ---- header ----
function renderHeader() {
  const count = cartItems().reduce((sum, i) => sum + i.qty, 0);
  const wishes = getWish().length;
  const user = load('fc_user', null);
  const page = location.pathname.split('/').pop().replace('.html', '');
  const active = (name) => (page === name ? 'class="active"' : '');
  if (!$('#header .nav')) {
    $('#header').innerHTML = `
      <div class="announce">🚚 Free delivery over Rs 2,000 · Use code <b>FRESH10</b> for 10% off</div>
      <div class="nav">
        <a href="index.html" class="logo"><span class="mark"><i data-lucide="leaf"></i></span> FreshCart</a>
        <form class="search" action="shop.html" autocomplete="off">
          <input class="field" name="q" placeholder="Search milk, apples, rice..." aria-label="Search groceries">
          <div id="suggest" class="suggest"></div>
        </form>
        <nav class="links" id="links"></nav>
      </div>`;
    $('[name=q]').addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      $('#suggest').innerHTML = q ? products.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 5)
        .map((p) => `<a href="product.html?id=${p.id}"><span>${pic(p)}</span>${p.name}<b>${money(p.price)}</b></a>`).join('') : '';
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('.search')) $('#suggest').innerHTML = ''; });
  }
  $('#links').innerHTML = `
    <a href="shop.html" ${active('shop')}>Shop</a>
    <a href="orders.html" ${active('orders')}>Orders</a>
    ${user ? `<button id="logout" title="Log out">Logout (${safe(user.name.split(' ')[0])})</button>` : '<a href="login.html">Login</a>'}
    <button id="theme" aria-label="Toggle dark mode"><i data-lucide="moon"></i></button>
    <a href="shop.html?wishlist=1" class="cart-link" aria-label="Wishlist"><i data-lucide="heart"></i>${wishes ? `<span class="badge">${wishes}</span>` : ''}</a>
    <a href="cart.html" id="cartButton" class="cart-link" aria-label="Cart"><i data-lucide="shopping-cart"></i>${count ? `<span class="badge">${count}</span>` : ''}</a>`;
  $('#logout')?.addEventListener('click', () => { localStorage.removeItem('fc_user'); renderHeader(); });
  icons();
}
renderHeader();

// back button on every page except home
if (!/(index\.html|\/)$/.test(location.pathname)) {
  app.insertAdjacentHTML('beforebegin', '<div class="back-row"><button type="button" class="back-btn"><span>←</span> Back</button></div>');
  $('.back-btn').addEventListener('click', () => {
    if (history.length > 1) history.back();
    else location.href = 'index.html';
  });
}