const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Get all  amazon cards products
router.get('/', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Get a single product by ID
router.get('/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).send('Product not found');
  res.json(product);
});


// Add a product (for admin/testing)
router.post('/', async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});


module.exports = router;