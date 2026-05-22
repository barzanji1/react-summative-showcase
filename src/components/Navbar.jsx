import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        gap: "1rem",
        padding: "1rem",
        background: "#111",
      }}
    >
      <Link to="/">Home</Link>

      <Link to="/products">Products</Link>

      <Link to="/products/new">Add Product</Link>
    </nav>
  );
}

export default Navbar;