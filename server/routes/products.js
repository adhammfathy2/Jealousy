const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'data', 'products.json');

function loadProducts() {
  const raw = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(raw);
}

// GET /api/products — list all products (supports ?category= and ?featured=true)
router.get('/', (req, res) => {
  try {
    let products = loadProducts();

    if (req.query.category) {
      products = products.filter(p => p.category === req.query.category);
    }
    if (req.query.featured === 'true') {
      products = products.filter(p => p.featured);
    }

    res.json({ count: products.length, products });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load products' });
  }
});

// GET /api/products/:id — single product
router.get('/:id', (req, res) => {
  try {
    const products = loadProducts();
    const product = products.find(p => p.id === parseInt(req.params.id));

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load product' });
  }
});

// GET /api/products/categories/list — all unique categories
router.get('/categories/list', (_req, res) => {
  try {
    const products = loadProducts();
    const categories = [...new Set(products.map(p => p.category))];
    res.json({ categories });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load categories' });
  }
});

module.exports = router;
