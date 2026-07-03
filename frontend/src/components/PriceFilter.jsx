function PriceFilter({ maxPrice, setMaxPrice }) {
  return (
    <div className="flex items-center gap-4">
      <label className="font-semibold">
        Max Price
      </label>

      <input
        type="range"
        min="0"
        max="100000"
        step="1000"
        value={maxPrice}
        onChange={(e) => setMaxPrice(Number(e.target.value))}
        className="w-52"
      />

      <span className="font-bold">
        ₹{maxPrice.toLocaleString()}
      </span>
    </div>
  );
}

export default PriceFilter;