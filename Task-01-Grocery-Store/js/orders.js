const orders = load('fc_orders', []);
const placed = new URLSearchParams(location.search).get('placed');

// demo tracking: the status moves forward as minutes pass
function tracker(order) {
  const step = Math.min(3, Math.floor((Date.now() - new Date(order.date)) / 60000));
  return `<ol class="track">${['Confirmed', 'Packing', 'On the way', 'Delivered']
    .map((name, i) => `<li class="${i <= step ? 'done' : ''}">${name}</li>`).join('')}</ol>`;
}

app.innerHTML = `<div class="stack" style="max-width:720px;margin:auto">
  ${placed ? `<p class="card success">✓ Order ${safe(placed)} placed successfully!</p>` : ''}
  <h1>Order history</h1>
  ${orders.length ? '' : '<p class="card">No orders yet. <a class="link" href="shop.html">Shop now</a></p>'}
  ${orders.map((o, index) => `<article class="card stack">
    <div class="row"><b>${o.id}</b><span class="muted">${new Date(o.date).toLocaleDateString('en-GB')}</span></div>
    ${tracker(o)}
    ${o.items.map((i) => `<p class="row"><span>${i.emoji} ${i.name} × ${i.qty}</span><span>${money(i.price * i.qty)}</span></p>`).join('')}
    <p class="muted">Delivery: ${o.slot}<br>${safe(o.address)}, ${safe(o.city)} · ${safe(o.payment)}</p>
    <div class="row total"><span>Total ${money(o.total)}</span><button class="btn small" data-reorder="${index}">Reorder</button></div>
  </article>`).join('')}
</div>`;

app.addEventListener('click', (e) => {
  const index = e.target.dataset.reorder;
  if (index === undefined) return;
  orders[index].items.forEach((i) => setQty(i.id, (getCart()[i.id] || 0) + i.qty));
  location.href = 'cart.html';
});
