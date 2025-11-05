import React, { useContext } from "react";
import { CartContext } from "./CartContext";

function Cart() {
  const { cartItems, removeFromCart } = useContext(CartContext);

  return (
    <div>
      <div
        className="cart-items"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {cartItems.length === 0 ? (
          <p style={{ color: "blue" }}>Your Amazon Cart is Empty</p>
        ) : (
          cartItems.map((item) => {
            const product = item.product || item;
            return (
              <div
                key={item._id || product._id}
                style={{
                  border: "1px solid #ccc",
                  margin: "10px",
                  padding: "10px",
                  width: "220px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  borderRadius: "8px",
                  textAlign: "center",
                }}
              >
                <img
                  src={product.image}
                  alt={product.title}
                  style={{
                    width: "100%",
                    height: "120px",
                    objectFit: "contain",
                    borderRadius: "4px",
                  }}
                />
                <h2 style={{ fontSize: "1.1rem", margin: "10px 0 5px 0" }}>
                  {product.title}
                </h2>
                <p style={{ fontWeight: "bold", color: "#f08804" }}>
                  ₹{product.price}
                </p>
                <p>Quantity: {item.quantity}</p>
                <button
                  style={{
                    marginTop: "10px",
                    background: "#f08804",
                    color: "#fff",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                  onClick={() => removeFromCart(item._id)}
                >
                  Remove from Cart
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default Cart;
