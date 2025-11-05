require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { use } = require("react");
const app = express();

// Middleware
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));
const productRoutes = require("./routes/products");
const cartRoutes = require("./routes/cart");


// Routes
app.use("/api/products", productRoutes);
app.use("/api", cartRoutes);
app.use("/api/product/:id", productRoutes); // New route for product details

app.get("/api/test", (req, res) => {
  res.json({ message: "Cart API working" });
});


app.get("/", (req, res) => {
  console.log("API is running...");
  res.send("API is running...");
});

// Connect to MongoDB and start the server
mongoose
  .connect(process.env.MONGO_URL, { useNewUrlParser: true })
  .then(() =>
    app.listen(process.env.PORT || 5000, () => console.log(`Server running on port ${process.env.PORT || 5000}`))
  )
  .catch((err) => console.log(err));
