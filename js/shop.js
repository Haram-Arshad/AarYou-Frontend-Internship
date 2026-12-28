const params = new URLSearchParams(location.search);
const MAX = Math.max(...products.map((p) => p.price));
const query = params.get('q') || '';

app.innerHTML = `<div class="layout">
  <aside class="card filters stack">
    <label>Category<select id="category" class="field"><option value="">All categories</option>
      ${categories.map((c) => `<option>${c.name}</option>`).join('')}</select></label>
    <label>Sort by<select id="sort" class="field">
      <option value="popular">Top rated</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
    <label>Max price: <span id="maxText"></span><input id="max" type="range" min="100" max="${MAX}" step="50" value="${MAX}" style="width:100%"></label>
    <label><input id="stock" type="checkbox"> In stock only</label>
    <a href="shop.html" class="link">Clear filters</a>
  </aside>
  <section><h2 id="title"></h2><div id="list" class="grid"></div></section>
</div>`;
$('#category').value = params.get('category') || '';

function redraw() {
  const category = $('#category').value;
  const sort = $('#sort').value;
  const max = Number($('#max').value);
  const list = products
    .filter((p) => !params.has('wishlist') || getWish().includes(p.id))
    .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    .filter((p) => !category || p.category === category)
    .filter((p) => p.price <= max && (!$('#stock').checked || p.inStock))
    .sort((a, b) => (sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : b.rating - a.rating));

  $('#maxText').textContent = money(max);
  $('#title').textContent = `${params.has('wishlist') ? 'My wishlist' : query ? `Results for "${query}"` : category || 'All products'} (${list.length})`;
  $('#list').innerHTML = list.map(productCard).join('') || '<p class="muted">No products match your filters.</p>';
}
$('.filters').addEventListener('input', redraw);
redraw();
