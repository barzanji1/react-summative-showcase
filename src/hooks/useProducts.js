import { useEffect, useState } from "react";

import {
  getProducts,
  addProduct,
  updateProduct,
} from "../services/api";

function useProducts() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const data = await getProducts();
    setProducts(data);
  }

  async function createProduct(product) {
    const newProduct = await addProduct(product);
    setProducts((prev) => [...prev, newProduct]);
  }

  async function editProduct(id, updatedValues) {
    const updated = await updateProduct(id, updatedValues);

    setProducts((prev) =>
      prev.map((product) =>
        product.id === id ? updated : product
      )
    );
  }

  const filteredProducts = [...products]
    .filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (!sortBy) return 0;
      if (sortBy === "price") return a.price - b.price;
      if (sortBy === "stock") return a.stock - b.stock;

      return a.name.localeCompare(b.name);
    });

  return {
    products: filteredProducts,
    search,
    setSearch,
    sortBy,
    setSortBy,
    createProduct,
    editProduct,
  };
}

export default useProducts;