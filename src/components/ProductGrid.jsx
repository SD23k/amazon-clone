import ProductCard from "./ProductCard";

function ProductGrid({ products=[], addToCart }) {
  return (
    <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", justifyContent: "center" }}>
      {products.length === 0 ? (
        <p>No products found</p>
      ) : (
        products.map((product) => (
          <ProductCard key={product._id} product={product} addToCart={addToCart} />
        ))
      )}
    </div>
  );
}

export default ProductGrid;
