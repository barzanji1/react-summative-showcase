function ProductSearch({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        padding: "0.75rem",
        width: "100%",
        marginBottom: "1rem",
      }}
    />
  );
}

export default ProductSearch;