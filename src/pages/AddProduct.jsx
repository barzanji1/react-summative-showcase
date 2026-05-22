import { useNavigate } from "react-router-dom";

import ProductForm from "../components/ProductForm";

import { useProductContext } from "../context/ProductContext";

function AddProduct() {
  const { createProduct } = useProductContext();

  const navigate = useNavigate();

  async function handleAddProduct(product) {
    await createProduct(product);

    navigate("/products");
  }

  return (
    <div>
      <h1>Add Product</h1>

      <ProductForm
        onSubmit={handleAddProduct}
        buttonText="Add Product"
      />
    </div>
  );
}

export default AddProduct;