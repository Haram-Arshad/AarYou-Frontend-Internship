function redraw() {
  const items = cartItems();
  if (!items.length) {
    app.innerHTML = '<div class="center">Your cart is empty 🛒<br><a class="btn" href="shop.html">Start shopping</a></div>';
    return;
  }
  app.innerHTML = `<div class="layout right">
    <div class="stack">${items.map((i) => `
      <div class="card row line">
        <div class="thumb" style="background:${i.color}">${pic(i)}</div>
        <div class="grow"><b>${i.name}</b><p class="muted">${money(i.price)} / ${i.unit}</p></div>
        ${stepper(i.id, i.qty)}
        <b>${money(i.price * i.qty)}</b>
        <button class="error" data-qty="0" data-id="${i.id}">Remove</button>
      </div>`).join('')}</div>
    ${summary('<a href="checkout.html" class="btn full">Proceed to checkout</a>')}
  </div>`;
}
redraw();
