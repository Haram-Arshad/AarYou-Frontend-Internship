const categories = [
  { name: 'Fruits', emoji: '🍎', color: '#fff1f2' },
  { name: 'Vegetables', emoji: '🥦', color: '#f0fdf4' },
  { name: 'Dairy & Eggs', emoji: '🥛', color: '#f0f9ff' },
  { name: 'Bakery', emoji: '🍞', color: '#fffbeb' },
  { name: 'Meat', emoji: '🍗', color: '#fff7ed' },
  { name: 'Pantry', emoji: '🍚', color: '#fefce8' },
  { name: 'Beverages', emoji: '🧃', color: '#f5f3ff' },
  { name: 'Snacks', emoji: '🍪', color: '#fdf2f8' },
]

// [id, name, category, price (Rs), unit, emoji, rating, inStock, description]
const rows = [
  [1, 'Red Apples', 'Fruits', 320, '1 kg', '🍎', 4.6, true, 'Crisp and sweet apples from northern orchards.'],
  [2, 'Bananas', 'Fruits', 180, '1 dozen', '🍌', 4.4, true, 'Ripe bananas, good for breakfast and shakes.'],
  [3, 'Kinnow Oranges', 'Fruits', 250, '1 dozen', '🍊', 4.8, true, 'Juicy seasonal kinnow.'],
  [4, 'Strawberries', 'Fruits', 450, '500 g', '🍓', 4.3, false, 'Fresh, fragrant strawberries.'],
  [5, 'Tomatoes', 'Vegetables', 140, '1 kg', '🍅', 4.2, true, 'Firm red tomatoes for salads and curries.'],
  [6, 'Potatoes', 'Vegetables', 90, '1 kg', '🥔', 4.5, true, 'All-purpose potatoes.'],
  [7, 'Carrots', 'Vegetables', 80, '1 kg', '🥕', 4.4, true, 'Sweet, crunchy carrots.'],
  [8, 'Broccoli', 'Vegetables', 220, '500 g', '🥦', 4.1, true, 'Green florets, cleaned and fresh.'],
  [9, 'Fresh Milk', 'Dairy & Eggs', 230, '1 litre', '🥛', 4.7, true, 'Pasteurised full cream milk.'],
  [10, 'Farm Eggs', 'Dairy & Eggs', 340, '12 pcs', '🥚', 4.6, true, 'Brown farm eggs.'],
  [11, 'Cheddar Cheese', 'Dairy & Eggs', 650, '200 g', '🧀', 4.5, true, 'Mild cheddar block.'],
  [12, 'Butter', 'Dairy & Eggs', 420, '200 g', '🧈', 4.4, true, 'Creamy salted butter.'],
  [13, 'Sandwich Bread', 'Bakery', 170, '1 loaf', '🍞', 4.3, true, 'Soft sliced bread, baked daily.'],
  [14, 'Croissants', 'Bakery', 380, '4 pcs', '🥐', 4.7, true, 'Flaky butter croissants.'],
  [15, 'Chicken Boneless', 'Meat', 850, '1 kg', '🍗', 4.5, true, 'Cleaned boneless chicken.'],
  [16, 'Mutton', 'Meat', 2300, '1 kg', '🥩', 4.6, true, 'Fresh mutton cuts.'],
  [17, 'Basmati Rice', 'Pantry', 390, '1 kg', '🍚', 4.8, true, 'Long grain aged basmati.'],
  [18, 'Pure Honey', 'Pantry', 900, '500 g', '🍯', 4.7, true, 'Natural honey.'],
  [19, 'Cooking Oil', 'Pantry', 560, '1 litre', '🌻', 4.2, true, 'Refined sunflower oil.'],
  [20, 'Mango Juice', 'Beverages', 260, '1 litre', '🥭', 4.3, true, 'Chilled mango nectar.'],
  [21, 'Green Tea', 'Beverages', 340, '30 bags', '🍵', 4.4, true, 'Light and refreshing green tea.'],
  [22, 'Mineral Water', 'Beverages', 100, '1.5 litre', '💧', 4.6, true, 'Sealed drinking water.'],
  [23, 'Chocolate Cookies', 'Snacks', 220, '1 pack', '🍪', 4.5, true, 'Cookies loaded with chocolate chips.'],
  [24, 'Potato Chips', 'Snacks', 150, '1 pack', '🍟', 4.1, true, 'Salted crispy chips.'],
]

const products = rows.map(([id, name, category, price, unit, emoji, rating, inStock, description]) => ({
  id, name, category, price, unit, emoji, rating, inStock, description,
  color: categories.find((c) => c.name === category).color,
}))

// Your photos are img/1.png ... img/24.png (the number is the product id).
// If a photo is missing, the illustration in img/art is shown instead.
products.forEach((p) => { p.photo = `img/${p.id}.png`; p.art = `img/art/${p.id}.svg`; });
// category pictures: one product photo for each category
[1, 8, 9, 13, 15, 17, 20, 23].forEach((id, i) => { categories[i].photo = `img/${id}.png`; categories[i].art = `img/art/${id}.svg`; });
const pic = (item) => `<img class="pic" src="${item.photo}" alt="${item.name || ''}" draggable="false" onerror="this.onerror=null;this.src='${item.art}'">`;
const money = (n) => `Rs ${n.toLocaleString('en-PK')}`
const deliveryFee = (subtotal) => (subtotal >= 2000 ? 0 : 150)

// separate pictures for "Browse the aisles" only
categories.forEach((c, i) => (c.photo = `img/aisles/${i + 1}.png`));

// hover fill colour for each product (by id)
const FILL = [, '#f6b7b0', '#fbe38a', '#ffcc8f', '#f7aebb', '#f8b4a6', '#e6cba3', '#ffc596', '#c3e0a5',
  '#c5def2', '#ead7bd', '#fbe08f', '#fdeaa0', '#ecd0a2', '#f3cf98', '#f8cdbd', '#efb3b6',
  '#e9dfc4', '#f8d27a', '#f6dd85', '#ffc978', '#cbe0b4', '#b6e2f4', '#dfc2a4', '#f7b9a3'];