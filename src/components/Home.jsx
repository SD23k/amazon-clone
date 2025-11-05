import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductSwiper from "./Swiper";
import ProductGrid from "./productGrid";
import CategoryNav from "./CategoryNav";
import Pagination from "./Pagination";


function Home({ isLoggedIn, search, addToCart }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => {
        setProducts(res.data);
        setCategories([
          "All",
          ...new Set(res.data.map((product) => product.category)),
        ]);
      })
      .catch((err) => console.error(err));
  }, []);

  const itemsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = products.filter(
    (product) =>
      (product.title || "")
        .toLowerCase()
        .includes((search || "").toLowerCase()) &&
      (selectedCategory === "All" || product.category === selectedCategory)
  );

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredProducts.slice(
    startIdx,
    startIdx + itemsPerPage
  );

  if (!isLoggedIn) {
    return (
      <p style={{ textAlign: "center", marginTop: "2rem" }}>
        Please log in to use the app features
      </p>
    );
  }

  return (
    <div className="home-container">
      <CategoryNav
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <ProductSwiper />
      <ProductGrid products={currentItems || []} addToCart={addToCart} />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}

export default Home;
