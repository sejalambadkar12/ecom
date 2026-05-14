import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import { CartContext } from "../context/cartContext";

function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const context = useContext(CartContext);

  const addToCart = context?.addToCart;

  useEffect(() => {

    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
      });

  }, [id]);

  if (!product) {
    return <h2 className="text-center mt-5">Loading...</h2>;
  }

  return (
    <div className="container mt-5">

      <div className="row align-items-center">

        <div className="col-md-5">

          <img
            src={product.image}
            alt=""
            className="img-fluid"
            style={{
              height: "400px",
              objectFit: "contain",
            }}
          />

        </div>

        <div className="col-md-7">

          <h2>{product.title}</h2>

          <h3 className="text-success">
            ₹ {product.price}
          </h3>

          <p>{product.description}</p>

          <button
            className="btn btn-dark"
            onClick={() => addToCart(product)}
          >
            Add To Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;