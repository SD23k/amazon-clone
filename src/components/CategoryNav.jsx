function CategoryNav({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <div className="all-categories"  style={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "row",
          flexWrap: "wrap",
          width: "100%",
        }}>
      {categories.map((cat) => (
        <button
          aria-label={`Show ${cat} products`}
          key={cat}
          onClick={() => setSelectedCategory(cat)}
          style={{
            background: "#1e2224ff",
            border: "none",
            borderRadius: "1px",
            color: selectedCategory === cat ? "#2ab6eaff" : "#dde6f1ff",
            cursor: "pointer",
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryNav;
