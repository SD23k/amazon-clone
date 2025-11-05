import { useState ,useEffect} from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import "./App.css";
import Home from "./components/Home";
import Features from "./components/Features";
import About from "./components/About";
import Footer from "./components/Footer";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Cart from "./components/Cart";
import LoginForm from "./components/LoginForm";
import { CartProvider } from "./components/CartContext";
import ProductDetails from "./components/ProductDetails";
import Payment from "./components/payment";
import Privacy from "./components/Privacy";




function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true" || false;
  });
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem("userName") || "";
  });
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useState("light");
  const [cartItems, setCartItems] = useState([]);
  const removeFromCart = (index) => {
  setCartItems(cartItems.filter((_, idx) => idx !== index));
};

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  useEffect(() => {
    document.body.className = theme + "-theme";
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  function handleLogin(name) {
    setUserName(name);
    setIsLoggedIn(true);
    localStorage.setItem("userName", name);
    localStorage.setItem("isLoggedIn", "true");
  }

  function handleLogout() {
    setUserName("");
    setIsLoggedIn(false);
    localStorage.removeItem("userName");
    localStorage.removeItem("isLoggedIn");
  }

  return (
    <CartProvider>
    <BrowserRouter>
      <Navbar
        isLoggedIn={isLoggedIn}
        userName={userName}
        onLogin={handleLogin}
        onLogout={handleLogout}
        search={search}
        setSearch={setSearch}
        theme={theme}
        toggleTheme={toggleTheme}
        cartItems={cartItems}


      />
      <Sidebar />

      <Routes>
        <Route
          path="/"
          element={
            <Home isLoggedIn={isLoggedIn} userName={userName} search={search} addToCart={addToCart} />
          }
        />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/features" element={<Features />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy" element={<Privacy/>}/>
        <Route path="/cart" element={<Cart cartItems={cartItems} addToCart={addToCart} removeFromCart={removeFromCart}  />} />
        <Route path="/login" element={<LoginForm onLogin={handleLogin} />} />
        <Route path="/payment/:id" element={<Payment/>}/>
          
      </Routes>
      <Footer />
    </BrowserRouter>
    </CartProvider>
  );
}

export default App;
