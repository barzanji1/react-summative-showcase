import { createContext, useContext } from "react";
import useProducts from "../hooks/useProducts";

const ProductContext = createContext();

function ProductProvider({ children }) {
  const productData = useProducts();

  return (
    <ProductContext.Provider value={productData}>
      {children}
    </ProductContext.Provider>
  );
}

function useProductContext() {
  return useContext(ProductContext);
}

export { ProductProvider, useProductContext };