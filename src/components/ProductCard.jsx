import { Link } from "react-router-dom";

function ProductCard({ item }) {
  return (
    <div className="card h-100 shadow border-0">
      <img
        src={item.image}
        alt={item.title}
        className="card-img-top p-3"
        style={{
          height: "250px",
          objectFit: "contain",
        }}
      />

      <div className="card-body text-center">
        <h6>{item.title}</h6>

        <h5 className="text-success">
          ₹ {item.price}
        </h5>

        <Link
          to={`/product/${item.id}`}
          className="btn btn-dark w-100"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;