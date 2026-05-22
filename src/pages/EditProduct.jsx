import { useNavigate, useParams } from "react-router-dom";

import ProductForm from "../components/ProductForm";

import { useProductContext } from "../context/ProductContext";

function EditProduct() {
  const { id } = useParams();

  const navigate = useNavigate();

  const {
    products,
    editProduct,
  } = useProductContext();

  const product = products.find(
    (product) => product.id === Number(id)
  );

  if (!product) {
    return <h2>Product not found.</h2>;
  }

  async function handleEdit(updatedProduct) {
    await editProduct(product.id, updatedProduct);

    navigate("/products");
  }

  return (
    <div>
      <h1>Edit Product</h1>

      <ProductForm
        initialData={product}
        onSubmit={handleEdit}
        buttonText="Update Product"
      />
    </div>
  );
}

export default EditProduct;