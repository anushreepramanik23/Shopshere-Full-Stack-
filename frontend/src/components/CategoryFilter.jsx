function CategoryFilter({ category, setCategory }) {
  const categories = [
    "Electronics",
    "Fashion",
    "Grocery",
    "Beauty",
    "Home & Kitchen",
    "Sports",
    "Books",
    "Furniture",
    "Footwear",
    "Toys",
  ];

  return (
    <select
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      style={{
        padding: "14px 20px",
        borderRadius: "14px",
        border: "1px solid #ddd",
        fontSize: "18px",
        minWidth: "250px",
        cursor: "pointer",
        outline: "none",
        background: "#fff",
      }}
    >
      <option value="">All Categories</option>

      {categories.map((cat) => (
        <option key={cat} value={cat}>
          {cat}
        </option>
      ))}
    </select>
  );
}

export default CategoryFilter;