import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">
        All Products
      </h2>

      <div className="row">
        {products.map((item) => (
          <div className="col-md-3 mb-4" key={item.id}>
            <ProductCard item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;