function Sort({ setSortBy }) {
  return (
    <select
      onChange={(e) => setSortBy(e.target.value)}
      style={{
        padding: "0.75rem",
        marginBottom: "1rem",
      }}
    >
      <option value="">Sort Products</option>

      <option value="name">
        Name
      </option>

      <option value="price">
        Price
      </option>

      <option value="stock">
        Stock
      </option>
    </select>
  );
}

export default Sort;