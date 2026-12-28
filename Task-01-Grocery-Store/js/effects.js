// Advanced effects: parallax, 3D tilt, fly to cart, number count up
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let counted = false;

window.countUp = () => {
  document.querySelectorAll('[data-count]').forEach((el) => {
    const goal = Number(el.dataset.count);
    if (calm || counted) { el.textContent = goal; return; }
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / 1200, 1);
      el.textContent = Math.round(goal * t);
      if (t < 1) requestAnimationFrame(tick); else counted = true;
    };
    requestAnimationFrame(tick);
  });
};
countUp();

if (!calm && matchMedia('(hover: hover)').matches) {
  let tilted;
  document.addEventListener('pointermove', (e) => {
    // the hero picture follows the mouse a little
    const scene = document.querySelector('.scene object');
    if (scene) scene.style.translate = `${(e.clientX / innerWidth - 0.5) * 16}px ${(e.clientY / innerHeight - 0.5) * 12}px`;
    // cards lean towards the mouse
    const card = e.target.closest('.product, .tilt');
    if (tilted && tilted !== card) tilted.style.transform = '';
    tilted = card;
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(700px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg) translateY(-4px)`;
  });
}

// the product picture flies into the cart icon
document.addEventListener('click', (e) => {
  const button = e.target.closest('[data-qty], #add');
  if (calm || !button || !(button.id === 'add' || button.textContent.includes('Add'))) return;
  const img = button.closest('.product, .plate, .details')?.querySelector('.pic');
  const cart = $('#cartButton');
  if (!img || !cart) return;
  const from = img.getBoundingClientRect();
  const to = cart.getBoundingClientRect();
  const ghost = img.cloneNode();
  ghost.className = 'ghost';
  Object.assign(ghost.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px` });
  document.body.append(ghost);
  ghost.animate(
    [{ transform: 'none' }, { transform: `translate(${to.left - from.left - from.width / 2}px, ${to.top - from.top - from.height / 2}px) scale(.1) rotate(30deg)`, opacity: 0.4 }],
    { duration: 800, easing: 'cubic-bezier(.5,-.2,.5,1)' },
  ).onfinish = () => ghost.remove();
}, true);
