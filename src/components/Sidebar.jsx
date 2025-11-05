import React, { useState } from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  const [collapsed, setCollapsed] = useState(true);

  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <button className="toggleBtn" onClick={() => setCollapsed(!collapsed)}>
      ☰
      </button>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/features">Features</Link>
        <Link to="/about">About</Link>
        <Link to="/electronics">Electronics</Link>
        <Link to="/clothing">Clothing</Link>
        <Link to="/books">Books</Link>
        <Link to="/grocery">Grocery</Link>
        <Link to="/toys">Toys</Link>
        <Link to="/fashion">Fashion</Link>
      </nav>
    </div>
  );
}
export default Sidebar;
