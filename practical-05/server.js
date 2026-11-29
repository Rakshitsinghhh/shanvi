const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3005;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// In-memory data store with initial seed items (with MongoDB architecture interface)
let products = [
  { id: '1', name: 'MacBook Pro M3 Max', category: 'Laptops', price: 2499, stock: 12 },
  { id: '2', name: 'Sony WH-1000XM5', category: 'Audio', price: 399, stock: 45 },
  { id: '3', name: 'Logitech MX Master 3S', category: 'Accessories', price: 99, stock: 80 }
];

console.log('[DATABASE] Initialized with MongoDB-compatible memory fallback store.');

// CRUD Endpoints
// READ: Get all
app.get('/api/products', (req, res) => {
  const { search } = req.query;
  if (search) {
    const q = search.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    return res.json(filtered);
  }
  res.json(products);
});

// CREATE: Add product
app.post('/api/products', (req, res) => {
  const { name, category, price, stock } = req.body;
  if (!name || !price) {
    return res.status(400).json({ error: 'Name and price are required' });
  }
  const newProduct = {
    id: Date.now().toString(),
    name: name.trim(),
    category: category ? category.trim() : 'General',
    price: parseFloat(price),
    stock: parseInt(stock) || 0
  };
  products.unshift(newProduct);
  res.status(201).json(newProduct);
});

// UPDATE: Edit product
app.put('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const index = products.findIndex(p => p.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  const { name, category, price, stock } = req.body;
  products[index] = {
    ...products[index],
    name: name !== undefined ? name.trim() : products[index].name,
    category: category !== undefined ? category.trim() : products[index].category,
    price: price !== undefined ? parseFloat(price) : products[index].price,
    stock: stock !== undefined ? parseInt(stock) : products[index].stock
  };
  res.json(products[index]);
});

// DELETE: Remove product
app.delete('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const index = products.findIndex(p => p.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  const deleted = products.splice(index, 1);
  res.json({ message: 'Deleted successfully', item: deleted[0] });
});

// Vercel service rewrites preserve the public request path.
// The same app also accepts unprefixed paths for standalone local runs.
const service = express();
service.disable('x-powered-by');
app.disable('x-powered-by');
service.use('/practical-05', app);
service.use(app);
module.exports = service;

if (require.main === module) {
  service.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(` Practical 05: CRUD App running on http://localhost:${PORT}`);
    console.log(` Student: Shanvi | Roll: 23BCON1740`);
    console.log(`=======================================================`);
  });
}
