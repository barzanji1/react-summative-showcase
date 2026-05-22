import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "1rem",
        borderRadius: "10px",
      }}
    >
      <h2>{product.name}</h2>

      <p>{product.description}</p>

      <p>Category: {product.category}</p>

      <p>${product.price}</p>

      <p>Stock: {product.stock}</p>

      <Link to={`/products/${product.id}/edit`}>
        Edit Product
      </Link>
    </div>
  );
}

export default ProductCard;