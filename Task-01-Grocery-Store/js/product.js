const product = products.find((p) => p.id === Number(new URLSearchParams(location.search).get('id')));
let quantity = 1;

function redraw() {
  if (!product) {
    app.innerHTML = '<div class="center">Product not found.<br><a class="btn" href="shop.html">Back to shop</a></div>';
    return;
  }
  const p = product;
  const inCart = getCart()[p.id];
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
  app.innerHTML = `
    <p class="muted"><a href="shop.html">Shop</a> / ${p.category} / ${p.name}</p>
    <div class="details">
      <div class="thumb" style="background:${p.color}">${pic(p)}</div>
      <div class="stack">
        <h1>${p.name}</h1>
        <p class="muted">⭐ ${p.rating} · ${p.unit}</p>
        <p class="price">${money(p.price)}</p>
        <p>${p.description}</p>
        ${p.inStock ? `<span class="stepper"><button id="less" aria-label="Decrease">−</button><b>${quantity}</b><button id="more" aria-label="Increase">+</button></span>
          <button id="add" class="btn">Add to cart</button>` : '<button class="btn" disabled>Out of stock</button>'}
        ${inCart ? `<p class="muted">✓ ${inCart} in your cart <a class="link" href="cart.html">View cart</a></p>` : ''}
      </div>
    </div>
    <h2>You may also like</h2><div class="grid">${related.map(productCard).join('')}</div>`;

  $('#less')?.addEventListener('click', () => { quantity = Math.max(1, quantity - 1); redraw(); });
  $('#more')?.addEventListener('click', () => { quantity = Math.min(20, quantity + 1); redraw(); });
  $('#add')?.addEventListener('click', () => { setQty(p.id, (getCart()[p.id] || 0) + quantity); redraw(); });
}
redraw();
