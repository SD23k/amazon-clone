import React, { useContext } from "react";
import LikeButton from "./LikeButton";
import { CartContext } from "./CartContext";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  // Prevent navigation when clicking buttons inside the card
  const stopPropagation = (e) => e.stopPropagation();

  return (
    <Link
      to={`/product/${product._id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="amazon-card" style={{ cursor: "pointer" }}>
        <img
          src={product.image}
          alt={product.title}
          className="amazon-card-img"
        />
        <h3 className="amazon-card-title">{product.title}</h3>
        <p className="amazon-card-price">₹{product.price}</p>
        <LikeButton />
        {addToCart && (
          <button
            style={{
              marginTop: "5px",
              marginBottom: "5px",
              background: "#f08804",
              color: "#fff",
              borderRadius: "10px",
              cursor:"pointer"
          
            }}
            onClick={(e) => {
              stopPropagation(e);
              addToCart(product);
            }}
          >
            Add to Cart
          </button>
        )}
        <button
          style={{
            marginTop: "5px",
            marginBottom: "5px",
            background: "#2162A1",
            color: "#fff",
            borderRadius: "10px",
            cursor:"pointer"
            
          }}
          className="amazon-card-btn"
          onClick={stopPropagation}
        >
          Buy Now
        </button>
      </div>
    </Link>
  );
}

export default ProductCard;
