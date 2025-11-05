require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
mongoose.connect(process.env.MONGO_URL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    await Product.deleteMany({});
    await Product.insertMany([
      { "title": "Wireless Headphones", "price": "₹1,999", "image": "https://m.media-amazon.com/images/I/61CGHv6kmWL._AC_UL320_.jpg", "category": "Electronics" },
      // ... add more objects
    ]);
    console.log('Seeded successfully');
    process.exit();
  });
