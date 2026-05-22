import ProductList from "../components/ProductList";
import ProductSearch from "../components/ProductSearch";
import Sort from "../components/Sort";

import { useProductContext } from "../context/ProductContext";

function Products() {
  const {
    products,
    search,
    setSearch,
    setSortBy,
  } = useProductContext();

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "2rem",
      }}
    >
      <h1>Products Dashboard</h1>

      <div
        style={{
          display: "flex",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        <div style={{ flex: 1 }}>
          <ProductSearch
            search={search}
            setSearch={setSearch}
          />
        </div>

        <Sort setSortBy={setSortBy} />
      </div>

      <ProductList products={products} />
    </div>
  );
}

export default Products;