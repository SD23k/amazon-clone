const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  ProductId: Number,
  title: String,
  price: String,
  image: String,
  category: String,
});

module.exports = mongoose.model('Product', productSchema);