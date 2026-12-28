const byId = (id) => products.find((p) => p.id === id);
const link = (name) => `shop.html?category=${encodeURIComponent(name)}`;

function redraw() {
  const features = [
    ['sprout', 'Fresh produce', 'Fruit and vegetables for every day.'],
    ['truck', 'Free delivery', 'On orders of Rs 2,000 or more.'],
    ['calendar-clock', 'Your time slot', 'Pick the day and hour that suit you.'],
    ['wallet', 'Pay on delivery', 'Cash or card at your door.'],
  ];
  app.innerHTML = `
    <section class="hero b-hero">
      <div class="b-copy">
        <span class="eyebrow">🌿 Your neighbourhood grocer</span>
        <h1>${'Fresh food you will love from the first bite'.split(' ').map((w, i) => `<span class="word" style="animation-delay:${i * 80}ms">${w}</span>`).join(' ')}</h1>
        <p>Fruits, vegetables, dairy and bakery, packed with care and delivered when you want them.</p>
        <a href="shop.html" class="btn orange">Shop the market →</a>
        <div class="mini-perks">${[['leaf', 'Fresh', 'produce'], ['heart', 'Packed', 'with care'], ['clock', 'Your', 'time slot']].map(([icon, a, b]) =>
          `<div><span><i data-lucide="${icon}"></i></span>${a}<br>${b}</div>`).join('')}</div>
      </div>
      <div class="scene">
        <object type="image/svg+xml" data="img/hero.svg" aria-label="Paper bag filled with fresh groceries"></object>
        <div class="seal"><i data-lucide="sprout"></i><b data-count="${products.length}">0</b>products</div>
      </div>
      <svg class="wave" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50C200 0 380 90 640 55S1010 0 1200 40V90H0Z"/></svg>
    </section>

    <section class="features">${features.map(([icon, title, text]) =>
      `<div><i data-lucide="${icon}"></i><b>${title}</b><p class="muted">${text}</p></div>`).join('')}</section>

    <section class="panel">
      <div><h2>Popular this week</h2><p>Top rated picks from our shelves.</p><a class="btn cream" href="shop.html">View all</a></div>
      ${[3, 17, 14].map(byId).map((p) => `<div class="plate">
        <a href="product.html?id=${p.id}">${pic(p)}</a><b>${p.name}</b><small>${p.unit}</small><strong>${money(p.price)}</strong>
        <button class="btn small" data-qty="${(getCart()[p.id] || 0) + 1}" data-id="${p.id}">+ Add</button></div>`).join('')}
    </section>

    <section><h2 class="heading">Browse the aisles</h2><div class="aisles">${categories.map((c) =>
      `<a class="aisle tilt" href="${link(c.name)}" style="background:${c.color}">${pic(c)}<b>${c.name}</b></a>`).join('')}</div></section>

    <section><h2 class="heading">You should try</h2><div class="grid">${[1, 9, 18, 23, 2, 11, 21, 5].map(byId).map(productCard).join('')}</div></section>

    <section class="promo organic"><div><h2>10% off your basket</h2><p>Enter code FRESH10 in your cart.</p><a class="btn orange" href="shop.html">Start shopping</a></div>
      <div class="basket" aria-hidden="true">${[13, 11, 18, 10].map((id) => pic(byId(id))).join('')}</div></section>

    <section><h2 class="heading">Good to know</h2>${[
      ['When will my order arrive?', 'In the date and time slot you pick at checkout.'],
      ['How much is delivery?', 'Rs 150, and free on orders of Rs 2,000 or more.'],
      ['How can I pay?', 'Cash or card when your order arrives.'],
    ].map(([q, a]) => `<details class="card faq"><summary>${q}</summary><p class="muted">${a}</p></details>`).join('')}</section>`;
  icons();
  window.countUp?.();
}
redraw();
