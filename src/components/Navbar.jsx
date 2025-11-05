import {
  FaHome,
  FaInfoCircle,
  FaCogs,
  FaSignInAlt,
  FaSignOutAlt,
  FaSearch,
  FaShoppingCart
} from "react-icons/fa";
import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";
import { Fa0, FaMoon, FaSun } from "react-icons/fa6";

function Navbar({
  isLoggedIn,
  userName,
  onLogin,
  onLogout,
  search,
  setSearch,
  theme,
  toggleTheme,
}) {
  const { cartItems } = useContext(CartContext);
  const navigate = useNavigate();
  const [inputName, setInputName] = useState("");

  // Calculate total quantity count in cart
  const itemCount = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);

  function handleSubmit(e) {
    e.preventDefault();
    if (inputName.trim() === "") {
      alert("Please enter a valid name");
      return;
    }
    onLogin(inputName);
    setInputName("");
    navigate('/login');
  }

  return (
    <nav className="navbar">
      <div className="amazon-logo" aria-label="Amazon Logo" nonce="in">
        <a href="/">
          <img src="/src/assets/amazon-logo.svg" alt="Amazon Logo" />
        </a>
      </div>
      <ul className="navbar-links">
        <li>
          <Link to="/">
            <FaHome style={{ marginRight: "6px" }} />
            Home
          </Link>
        </li>
        <li>
          <Link to="/features">
            <FaCogs style={{ marginRight: "6px" }} />
            Features
          </Link>
        </li>
        <li>
          <Link to="/about">
            <FaInfoCircle style={{ marginRight: "6px" }} />
            About
          </Link>
        </li>
      </ul>
      <div className="search-bar">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Amazon.in"
          className="search-input"
          style={{ paddingRight: "0.5rem" }}
        />
        <FaSearch
          style={{ display:"inline", position: "relative", left: "-2rem", color: "black" }}
        />
      </div>
      {/* Cart Icon with quantity badge */}
      <div className="cart-icon" style={{  position: "relative", marginRight: "1rem", fontSize: "2rem" }}>
        <Link to="/cart" style={{ color:"inherit" ,textDecoration:"none"}}>
          <FaShoppingCart />
          {itemCount > 0 && (
            <span className="cart-count"
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                borderRadius: "50%",
                padding: "0.2rem 0.5rem",
                background: "red",
                color: "white",
                fontSize: "0.7rem",
              }}>
              {itemCount}
            </span>
          )}
        </Link>
      </div>
      <div className="theme-toggle">
        <button onClick={toggleTheme} style={{ backgroundColor: "transparent", color:"goldenrod", cursor: "pointer", fontSize: "0.8rem" }}>
          {theme === "light" ? <FaMoon /> : <FaSun />}
        </button>
      </div>
      <div>
        {!isLoggedIn ? (
          <button style={{marginRight:"2.5rem",marginBottom:".8rem",backgroundColor:"transparent",border:"2px solid whiite"}} onClick={() => navigate('/login')} className="login-button">
            <FaSignInAlt style={{ marginRight: "6px", color:"white" }} />
            Login
          </button>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span>Welcome, {userName}!</span>
            <button style={{marginRight: "2.5rem", marginBottom: ".8rem", backgroundColor: "transparent", border: "2px solid white", borderRadius: "4px"}} className="logout-button" onClick={onLogout}>
              <FaSignOutAlt style={{ marginRight: "6px", color: "white" }} />
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
