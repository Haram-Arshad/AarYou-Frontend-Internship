const SLOTS = [
  { label: '9 AM - 12 PM', start: 9 }, { label: '12 PM - 3 PM', start: 12 },
  { label: '3 PM - 6 PM', start: 15 }, { label: '6 PM - 9 PM', start: 18 },
];

// next 4 days that still have an open slot
const now = new Date();
const days = [0, 1, 2, 3, 4].map((offset) => {
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
  return {
    label: offset === 0 ? 'Today' : date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }),
    full: date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }),
    slots: SLOTS.filter((s) => offset > 0 || s.start > now.getHours() + 1),
  };
}).filter((d) => d.slots.length).slice(0, 4);

let day = 0;
let slot = '';
const user = load('fc_user', null);

if (!cartItems().length) location.replace('cart.html');

app.innerHTML = `<form id="checkout" class="layout right">
  <div class="stack">
    <div class="card stack"><h2>Delivery details</h2>
      <input class="field" name="name" required placeholder="Full name" value="${safe(user?.name)}">
      <input class="field" name="phone" required pattern="03[0-9]{9}" title="11 digits, e.g. 03001234567" placeholder="Phone (03XXXXXXXXX)">
      <textarea class="field" name="address" required minlength="10" placeholder="Complete address"></textarea>
      <input class="field" name="city" required placeholder="City">
    </div>
    <div class="card stack"><h2>Delivery slot</h2>
      <div id="days" class="chips"></div><div id="slots" class="chips"></div><p id="error" class="error"></p>
    </div>
    <div class="card stack"><h2>Payment</h2>
      <p><label><input type="radio" name="payment" value="Cash on delivery" checked> Cash on delivery</label></p>
      <p><label><input type="radio" name="payment" value="Card on delivery"> Card on delivery</label></p>
    </div>
  </div>
  ${summary('<button class="btn full">Place order</button>')}
</form>`;

function drawSlots() {
  $('#days').innerHTML = days.map((d, i) => `<button type="button" class="chip ${i === day ? 'selected' : ''}" data-day="${i}">${d.label}</button>`).join('');
  $('#slots').innerHTML = days[day].slots.map((s) => `<button type="button" class="chip ${s.label === slot ? 'selected' : ''}" data-slot="${s.label}">${s.label}</button>`).join('');
}
drawSlots();

$('#checkout').addEventListener('click', (e) => {
  const { day: d, slot: s } = e.target.dataset;
  if (d !== undefined) { day = Number(d); slot = ''; drawSlots(); }
  if (s) { slot = s; $('#error').textContent = ''; drawSlots(); }
});

$('#checkout').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!slot) { $('#error').textContent = 'Please choose a delivery time slot.'; return; }
  const order = {
    ...Object.fromEntries(new FormData(e.target)),
    id: 'FC-' + Date.now().toString().slice(-6),
    date: new Date().toISOString(),
    slot: `${days[day].full}, ${slot}`,
    items: cartItems().map(({ id, name, emoji, qty, price }) => ({ id, name, emoji, qty, price })),
    total: totals().total,
  };
  save('fc_orders', [order, ...load('fc_orders', [])]);
  save('fc_cart', {});
  location.href = `orders.html?placed=${order.id}`;
});
