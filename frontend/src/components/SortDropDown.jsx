function SortDropdown({ sort, setSort }) {
  return (
    <select
      value={sort}
      onChange={(e) => setSort(e.target.value)}
      className="border rounded-xl px-4 py-3"
    >
      <option value="">Sort By</option>
      <option value="low">Price: Low to High</option>
      <option value="high">Price: High to Low</option>
      <option value="rating">Highest Rated</option>
      <option value="name">Name (A-Z)</option>
    </select>
  );
}

export default SortDropdown;