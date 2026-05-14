import { Link } from "react-router-dom";

import { useContext } from "react";

import { CartContext } from "../context/cartContext";

function Navbar() {

  const context = useContext(CartContext);

  const cart = context?.cart || [];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">

      <Link
        className="navbar-brand fw-bold"
        to="/"
      >
        ShopEasy
      </Link>

      <div className="ms-auto">

        <Link
          className="btn btn-outline-light me-2"
          to="/"
        >
          Home
        </Link>

        <Link
          className="btn btn-outline-light me-2"
          to="/products"
        >
          Products
        </Link>

        <Link
          className="btn btn-outline-light me-2"
          to="/cart"
        >
          Cart ({cart.length})
        </Link>

        <Link
          className="btn btn-outline-light me-2"
          to="/orders"
        >
          My Orders
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;