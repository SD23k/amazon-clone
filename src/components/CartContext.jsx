import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

// Create Context
export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetchCartItems();
  }, []);

  // Fetch cart items from backend
  const fetchCartItems = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/cart");
      setCartItems(res.data);
    } catch (err) {
      console.error("Failed to fetch cart items:", err);
    }
  };


  // Add product to cart      
  const addToCart = async (product) => {
    try {
      await axios.post("http://localhost:5000/api/cart", { productId: product._id });
      await fetchCartItems(); // Refresh cart after add
    } catch (err) {
      console.error("Failed to add to cart:", err);
    }
  };

  // Remove item from cart
  const removeFromCart = async (cartItemId) => {
    try {
      await axios.delete(`http://localhost:5000/api/cart/${cartItemId}`);
      fetchCartItems(); // Refresh after remove
    } catch (err) {
      console.error("Failed to remove from cart:", err);
    }
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
