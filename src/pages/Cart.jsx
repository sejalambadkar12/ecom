import { useContext, useState } from "react";

import { CartContext } from "../context/cartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();

  const context = useContext(CartContext);

  const cart = context?.cart || [];

  const [quantity, setQuantity] = useState(1);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * quantity,
    0
  );

  return (
    <div className="container mt-4">

      <div className="row">

        {/* Left Side */}

        <div className="col-md-8">

          <h3 className="mb-4 fw-bold">
            Shopping Cart
          </h3>

          {cart.length === 0 ? (

            <div className="card p-5 text-center shadow">

              <h4>Your Cart is Empty</h4>

            </div>

          ) : (

            cart.map((item, index) => (

              <div
                className="card mb-4 shadow border-0"
                key={index}
              >

                <div className="row g-0 align-items-center">

                  {/* Product Image */}

                  <div className="col-md-3 text-center p-3">

                    <img
                      src={item.image}
                      alt=""
                      className="img-fluid"
                      style={{
                        height: "180px",
                        objectFit: "contain",
                      }}
                    />

                  </div>

                  {/* Product Details */}

                  <div className="col-md-6">

                    <div className="card-body">

                      <h5 className="fw-bold">
                        {item.title}
                      </h5>

                      <h4 className="text-success mt-3">
                        ₹ {item.price}
                      </h4>

                      {/* Quantity */}

                      <div className="d-flex align-items-center mt-3">

                        <button
                          className="btn btn-outline-dark"
                          onClick={() =>
                            setQuantity(quantity > 1 ? quantity - 1 : 1)
                          }
                        >
                          -
                        </button>

                        <span className="mx-3 fs-5">
                          {quantity}
                        </span>

                        <button
                          className="btn btn-outline-dark"
                          onClick={() =>
                            setQuantity(quantity + 1)
                          }
                        >
                          +
                        </button>

                      </div>

                      {/* Buttons */}

                      <div className="mt-4">

                        <button className="btn btn-danger me-3">
                          Remove
                        </button>

                        <button
                          className="btn btn-warning"
                          onClick={() => navigate("/checkout")}
                        >
                          Buy Now
                        </button>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            ))

          )}

        </div>

        {/* Right Side Price Section */}

        <div className="col-md-4">

          <div className="card shadow border-0 p-4">

            <h4 className="fw-bold mb-4">
              Price Details
            </h4>

            <div className="d-flex justify-content-between mb-3">

              <span>Total Items</span>

              <span>{cart.length}</span>

            </div>

            <div className="d-flex justify-content-between mb-3">

              <span>Total Price</span>

              <span className="fw-bold text-success">
                ₹ {totalPrice.toFixed(2)}
              </span>

            </div>

            <hr />

            <button
  className="btn btn-warning w-100 mt-3"
  onClick={() => navigate("/checkout")}
>
  Proceed To Checkout
</button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Cart;