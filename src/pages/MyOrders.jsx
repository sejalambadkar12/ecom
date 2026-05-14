import { useContext } from "react";

import { CartContext } from "../context/cartContext";

function MyOrders() {

  const context = useContext(CartContext);

  const orders = context?.orders || [];

  return (

    <div className="container mt-5">

      <h2 className="text-center fw-bold mb-5">
        My Orders
      </h2>

      {orders.length === 0 ? (

        <div className="card shadow border-0 p-5 text-center">

          <h4>No Orders Found</h4>

        </div>

      ) : (

        orders.map((item, index) => (

          <div
            className="card shadow border-0 mb-4"
            key={index}
          >

            <div className="row align-items-center">

              {/* Image */}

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

              {/* Details */}

              <div className="col-md-6">

                <div className="card-body">

                  <h5 className="fw-bold">
                    {item.title}
                  </h5>

                  <h4 className="text-success mt-3">
                    ₹ {item.price}
                  </h4>

                  <p className="mb-1">
                    <strong>Order ID:</strong>
                    #ORD{1000 + index}
                  </p>

                  <p className="mb-1">
                    <strong>Order Date:</strong>
                    {new Date().toLocaleDateString()}
                  </p>

                  <p className="text-success fw-bold mt-2">
                    Order Placed Successfully
                  </p>

                </div>

              </div>

              {/* Status */}

              <div className="col-md-3 text-center">

                <button className="btn btn-success">
                  Delivered
                </button>

              </div>

            </div>

          </div>

        ))

      )}

    </div>

  );

}

export default MyOrders;