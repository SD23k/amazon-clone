const express = require('express');
const router = express.Router();
const CartItem = require('../models/CartItem');

// Get all cart items
router.get('/cart', async (req, res) => {
  const cart = await CartItem.find().populate('product');
  res.json(cart);
});

// Add to cart
router.post('/cart', async (req, res) => {
  console.log("Request Body:", req.body); // Debugging line
  
  const {productId} = req.body;
  let cartItem = await CartItem.findOne({ product:productId });
  if (cartItem) {
    cartItem.quantity += 1;
    await cartItem.save();
  } else {
    cartItem = new CartItem({ product: productId, quantity: 1 });
    await cartItem.save();
  }
  res.json(cartItem);
});


// Remove from cart
router.delete('/cart/:id', async (req, res) => {
  await CartItem.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;