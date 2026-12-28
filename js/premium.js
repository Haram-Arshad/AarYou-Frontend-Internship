// Footer, cart drawer, toast, wishlist, coupon, theme and scroll animations
$('#footer').innerHTML = `
  <div class="foot">
    <div><h3>🌿 FreshCart</h3><p>Fresh groceries delivered in the time slot you choose.</p></div>
    <div><h4>Shop</h4>${categories.slice(0, 4).map((c) => `<a href="shop.html?category=${encodeURIComponent(c.name)}">${c.name}</a>`).join('')}</div>
    <div><h4>Account</h4><a href="login.html">Login</a><a href="orders.html">My orders</a><a href="cart.html">Cart</a><a href="shop.html?wishlist=1">Wishlist</a></div>
    <div><h4>Newsletter</h4><p>Get weekly deals (demo).</p>
      <form id="news" class="coupon"><input class="field" type="email" required placeholder="Your email" aria-label="Email"><button class="btn small orange">Join</button></form></div>
  </div>
  <p class="copy">© 2026 FreshCart · Demo store · Built by Haram Arshad</p>`;

document.body.insertAdjacentHTML('beforeend', `
  <div id="shade" class="shade"></div>
  <aside id="drawer" class="drawer" aria-label="Cart"></aside>
  <div id="toast" class="toast" role="status"></div>
  <button id="top" class="to-top" aria-label="Back to top">↑</button>`);

let toastTimer;
function toast(message) {
  $('#toast').textContent = message;
  $('#toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 2200);
}

window.drawDrawer = () => {
  const items = cartItems();
  const { subtotal } = totals();
  const left = 2000 - subtotal;
  $('#drawer').innerHTML = `
    <div class="row"><h2>Your cart</h2><button data-close aria-label="Close">✕</button></div>
    <p class="muted">${left > 0 ? `Add ${money(left)} more for free delivery` : '🎉 You have free delivery!'}</p>
    <div class="bar"><i style="width:${Math.min(100, subtotal / 20)}%"></i></div>
    <div class="drawer-list">${items.map((i) => `<div class="row">
      <span class="mini" style="background:${i.color}">${pic(i)}</span>
      <span class="grow"><b>${i.name}</b><br><small>${money(i.price * i.qty)}</small></span>${stepper(i.id, i.qty)}
    </div>`).join('') || '<p class="muted">Your cart is empty.</p>'}</div>
    <p class="row total"><span>Subtotal</span><span>${money(subtotal)}</span></p>
    <a class="btn full" href="cart.html">View cart</a>`;
};
drawDrawer();

const openDrawer = (open) => {
  $('#drawer').classList.toggle('open', open);
  $('#shade').classList.toggle('open', open);
};

// capture phase: runs before the page redraws and removes the clicked button
document.addEventListener('click', (e) => {
  const link = e.target.closest('#cartButton');
  if (link && !/cart\.html|checkout\.html/.test(location.pathname)) { e.preventDefault(); openDrawer(true); }
  if (e.target.closest('[data-close], #shade')) openDrawer(false);

  const add = e.target.closest('[data-qty]');
  if (add && add.textContent.includes('Add')) toast('Added to cart ✓');
  if (e.target.closest('#add')) toast('Added to cart ✓');

  const heart = e.target.closest('[data-wish]');
  if (heart) {
    const id = Number(heart.dataset.wish);
    const saved = getWish().includes(id);
    save('fc_wish', saved ? getWish().filter((x) => x !== id) : [...getWish(), id]);
    toast(saved ? 'Removed from wishlist' : 'Saved to wishlist ♥');
    renderHeader();
    heart.classList.toggle('on', !saved);
    heart.textContent = saved ? '♡' : '♥';
    if (location.search.includes('wishlist')) window.redraw?.();
  }

  if (e.target.closest('#theme')) {
    const dark = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : '';
    localStorage.setItem('fc_theme', dark ? 'dark' : 'light');
  }

  if (e.target.closest('#apply')) {
    if ($('#code').value.trim().toUpperCase() !== 'FRESH10') return toast('That code is not valid');
    save('fc_coupon', 'FRESH10');
    toast('Coupon applied: 10% off');
    if (window.redraw) window.redraw();
    else { // checkout: update only the summary, so typed details stay
      $('#checkout aside').outerHTML = summary('<button class="btn full">Place order</button>');
    }
  }
  if (e.target.closest('#top')) window.scrollTo({ top: 0, behavior: 'smooth' });
}, true);

// glowing line that fills as you scroll
document.body.insertAdjacentHTML('beforeend', '<div class="glow-top"><i></i></div><div class="glow-side"><i></i></div>');
function fillLine() {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.documentElement.style.setProperty('--scroll', max > 0 ? Math.min(scrollY / max, 1) : 0);
}
window.addEventListener('scroll', fillLine, { passive: true });
window.addEventListener('resize', fillLine);
fillLine();

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') openDrawer(false); });
document.addEventListener('submit', (e) => {
  if (e.target.id !== 'news') return;
  e.preventDefault();
  e.target.reset();
  toast('Thanks for joining (demo)');
});
window.addEventListener('scroll', () => {
  $('#header').classList.toggle('scrolled', scrollY > 20);
  $('#top').classList.toggle('show', scrollY > 500);
});

// sections fade in as you scroll to them
const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: 0.05 });
document.querySelectorAll('main section:not(.hero)').forEach((el) => { el.classList.add('reveal'); observer.observe(el); });
document.querySelectorAll('.features > div, .aisle, .plate, .grid > .product').forEach((el, i) => el.style.setProperty('--delay', `${(i % 4) * 120}ms`));
setTimeout(() => document.body.classList.add('loaded'), 900); // no replay when a page redraws
